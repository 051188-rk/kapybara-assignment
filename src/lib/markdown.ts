import { marked } from "marked";
import DOMPurify from "isomorphic-dompurify";

export function mdToHtml(md: string) {
  const raw = marked.parse(md, { breaks: true });
  return DOMPurify.sanitize(raw as string);
}
