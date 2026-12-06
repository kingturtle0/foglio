import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Post } from "./types";

// 글은 content/posts/*.md 파일 하나가 글 하나입니다. 파일 이름(확장자 제외)이 주소(slug)가 됩니다.
// 빌드 시점에만 읽히므로 GitHub Pages 정적 배포에서도 그대로 동작합니다.
const postsDirectory = path.join(process.cwd(), "content", "posts");

// draft: true 인 글은 로컬 개발 서버(npm run dev)에서만 보이고, 배포 빌드에서는 빠집니다.
const showDrafts = process.env.NODE_ENV === "development";

function toDateString(value: unknown, file: string): string {
  // YAML은 따옴표 없는 날짜를 Date 객체로 읽기 때문에 둘 다 받아 YYYY-MM-DD로 맞춥니다.
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  throw new Error(`${file}: date는 YYYY-MM-DD 형식이어야 합니다.`);
}

function requireString(value: unknown, field: string, file: string): string {
  if (typeof value !== "string" || value.trim() === "") throw new Error(`${file}: ${field}가 비어 있습니다.`);
  return value.trim();
}

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(postsDirectory, file), "utf8");
  const { data, content } = matter(raw);
  const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];

  return {
    slug: file.replace(/\.md$/, ""),
    title: requireString(data.title, "title", file),
    date: toDateString(data.date, file),
    summary: requireString(data.summary, "summary", file),
    tags,
    draft: data.draft === true,
    html: marked.parse(content, { async: false }),
  };
}

let cache: Post[] | undefined;

export function getPosts(): Post[] {
  if (!cache || showDrafts) {
    const files = fs.existsSync(postsDirectory) ? fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".md")) : [];
    cache = files.map(readPost).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  }
  return cache.filter((post) => showDrafts || !post.draft);
}

export const getPostBySlug = (slug: string) => getPosts().find((post) => post.slug === slug);

export const formatPostDate = (date: string) => date.replaceAll("-", ".");
