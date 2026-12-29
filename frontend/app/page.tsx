import Sidebar from "@/components/Sidebar";
import Stories from "@/components/Stories";
import Post from "@/components/Post";
import { posts } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Sidebar />
      <main className="flex justify-center gap-28 px-4 pb-20 md:ml-22.5">
        <section className="w-full max-w-190 min-w-0">
          <Stories />
          <div className="pt-6">
            {posts.map((p) => <Post key={p.user} post={p} />)}
          </div>
        </section>
      </main>
    </>
  );
}