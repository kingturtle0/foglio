import Link from "next/link";
import type { Post } from "@/content/types";
import { PostList } from "./post-list";

export function RecentPosts({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="writing-section" id="writing" aria-labelledby="writing-title">
      <div className="section-heading"><p className="section-index">04</p><h2 className="section-label" id="writing-title">최근 글</h2></div>
      <PostList posts={posts} />
      <Link className="text-link writing-section__more" href="/writing">글 전체 보기 <span aria-hidden="true">→</span></Link>
    </section>
  );
}
