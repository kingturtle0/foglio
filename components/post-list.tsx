import Link from "next/link";
import { formatPostDate } from "@/content/posts";
import type { Post } from "@/content/types";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="post-list">
      {posts.map((post) => (
        <article className="post-row" key={post.slug}>
          <Link className="post-row__link" href={`/writing/${post.slug}`}>
            <time className="post-row__date" dateTime={post.date}>{formatPostDate(post.date)}</time>
            <div className="post-row__content">
              <h3>{post.title}{post.draft ? <span className="post-draft">초안</span> : null}</h3>
              <p className="post-row__summary">{post.summary}</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
