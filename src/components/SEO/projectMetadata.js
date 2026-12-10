import { stripHtml } from "../../utils/textUtils.js";

export function projectMetadata(project) {
  const name = stripHtml(project.project_name || project.slug.replace(/-/g, " "));
  const subject = {
    nusukibd: "Hajj and Umrah Travel Management",
    nusuki: "Hajj and Umrah Travel Management",
    veringroup: "E-commerce Platform Development",
  }[name.toLowerCase().replace(/[^a-z0-9]/g, "")];
  const title = [name, subject, "Eshrak G"].filter(Boolean).join(" | ");
  const description = stripHtml(project.short_description || project.description) ||
    `Explore ${name}, ${subject || "a software development project"} in Eshrak G’s portfolio.`;
  return [title, description];
}
