import test from "node:test";
import assert from "node:assert/strict";
import { createChat } from "../src/components/VisitorChat/chatSession.js";

test("opening is passive; sends poll the transcript, including owner replies, without duplicates; refresh rebuilds from zero", async () => {
  let saved, page = 0;
  const storage = () => ({ getItem: () => saved, setItem: (_, value) => { saved = value; } });
  const id = "test-conversation";
  const calls = [];
  const rows = ["visitor", "assistant", "visitor", "owner"].map((sender, index) => ({ id: index + 1, sender, text: sender }));
  async function request(args) {
    calls.push(args);
    if (args.text) return { data: { conversation_id: id, token: "test-token", message_id: 99 } };
    page++;
    return { data: page === 1 ? rows.slice(0, 2) : rows, next_cursor: page === 1 ? 2 : 4 };
  }
  const chat = createChat(request, storage);
  try {
    chat.activate(true);
    assert.equal(await chat.send("   "), false);
    assert.equal(calls.length, 0);
    const first = chat.send("Hello");
    assert.equal(await chat.send("Hello"), false);
    await first;
    assert.equal(calls[1].cursor, 0);
    assert.equal(chat.snapshot().messages.length, 2);
    await chat.send("A demo?");
    assert.equal(calls[2].session.token, "test-token");
    assert.equal(calls[3].cursor, 2);
    assert.deepEqual(chat.snapshot().messages, rows);
    chat.activate(false);
    chat.activate(true);
    await Promise.resolve();
    assert.equal(calls[4].cursor, 4);
    assert.deepEqual(chat.snapshot().messages, rows);
  } finally { chat.dispose(); }
  const restored = createChat(request, storage);
  try {
    restored.activate(true);
    await Promise.resolve();
    assert.equal(calls.at(-1).cursor, 0);
    assert.equal(calls.at(-1).session.conversation_id, id);
    assert.deepEqual(restored.snapshot().messages, rows);
  } finally { restored.dispose(); }
});

test("expired conversation requires explicit reset and never replays a message", async () => {
  let calls = 0, cleared = false;
  const chat = createChat(async () => { calls++; throw Object.assign(new Error(), { status: 404 }); },
    () => ({ getItem: () => '{"conversation_id":"old","token":"test"}', removeItem: () => { cleared = true; } }));
  assert.equal(await chat.send("Keep my draft"), false);
  assert.equal(chat.snapshot().expired, true);
  chat.reset();
  assert.equal(cleared, true);
  assert.equal(calls, 1);
});
