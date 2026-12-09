import { apiBaseUrl, portfolioRequest } from "../../redux/api/baseApi";

// Use the shared transport directly: bearer credentials never enter Redux actions.
const root = /\/api\/?$/.test(apiBaseUrl) ? "chat/conversations" : "api/chat/conversations";

export async function chatRequest({ session, text, cursor, signal }) {
  let url = root;
  const headers = { Accept: "application/json" };
  if (session) {
    url += "/" + encodeURIComponent(session.conversation_id) + "/messages";
    headers.Authorization = "Bearer " + session.token;
  }
  const args = { url, headers, cache: "no-store", credentials: "omit" };
  if (text !== undefined) {
    args.method = "POST";
    headers["Content-Type"] = "application/json";
    args.body = { text };
  } else {
    args.params = { after: cursor };
  }
  const result = await portfolioRequest(args, { signal, type: text === undefined ? "query" : "mutation" }, {});
  if (result.error || !result.data?.success) {
    const error = new Error("Chat request failed");
    error.status = result.meta?.response?.status ?? result.error?.status;
    error.feedback = result.error?.data?.errors?.text?.[0] || result.error?.data?.message;
    const retry = result.meta?.response?.headers.get("Retry-After");
    if (retry) {
      const seconds = Number(retry);
      const timestamp = Date.parse(retry);
      error.wait = Number.isFinite(seconds) ? seconds * 1000 : Number.isFinite(timestamp) ? timestamp - Date.now() : undefined;
    }
    throw error;
  }
  return result.data;
}
