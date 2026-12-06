import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { formatPostDate, getPostBySlug, getPosts } from "@/content/posts";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

// 정적 export는 경로가 하나도 없으면 빌드가 실패하므로, 글이 없을 때는 자리 표시 경로 하나를 만들어 404로 보냅니다.
export function generateStaticParams() {
  const posts = getPosts();
  return posts.length > 0 ? posts.map(({ slug }) => ({ slug })) : [{ slug: "_empty" }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "글을 찾을 수 없습니다" };
  }

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="site-shell">
      <Header />
      <main>
        <article className="project-article">
          <Link className="back-link" href="/writing"><span aria-hidden="true">←</span> 글 목록</Link>
          <header className="article-header">
            <p className="article-header__year">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              {post.tags.length > 0 ? <span> · {post.tags.join(", ")}</span> : null}
              {post.draft ? <span className="post-draft">초안</span> : null}
            </p>
            <h1>{post.title}</h1>
            <p className="article-header__summary">{post.summary}</p>
          </header>
          <div className="article-body post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
        </article>
      </main>
      <Footer />
    </div>
  );
}
