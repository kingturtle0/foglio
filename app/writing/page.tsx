import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PostList } from "@/components/post-list";
import { getPosts } from "@/content/posts";

export const metadata: Metadata = {
  title: "글",
  description: "일하며 고민하고 배운 것을 정리한 글",
};

export default function WritingPage() {
  const posts = getPosts();

  return (
    <div className="site-shell">
      <Header />
      <main className="writing-page">
        <header className="article-header">
          <h1>글</h1>
          <p className="article-header__summary">일하며 고민하고 배운 것을 정리합니다.</p>
        </header>
        {posts.length > 0 ? <PostList posts={posts} /> : <p className="writing-empty">아직 공개된 글이 없습니다.</p>}
      </main>
      <Footer />
    </div>
  );
}
