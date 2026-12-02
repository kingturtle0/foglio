import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Intro } from "@/components/intro";
import { ProjectList } from "@/components/project-list";
import { RecentPosts } from "@/components/recent-posts";
import { experiences } from "@/content/experience";
import { getPosts } from "@/content/posts";
import { getFeaturedProjects } from "@/content/projects";

export default function Home() {
  return (
    <div className="site-shell">
      <Header />
      <main>
        <Intro />
        <ProjectList projects={getFeaturedProjects()} />
        <Experience entries={experiences} />
        <RecentPosts posts={getPosts().slice(0, 3)} />
      </main>
      <Footer />
    </div>
  );
}
