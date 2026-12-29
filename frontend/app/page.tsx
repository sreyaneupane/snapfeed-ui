import Sidebar from "@/components/Sidebar";
import Stories from "@/components/Stories";

export default function Home() {
  return (
    <>
      <Sidebar />
      <main className="flex justify-center gap-28 px-4 pb-20 md:ml-22.5">
        <section className="w-full max-w-190 min-w-0">
          <Stories />
        </section>
      </main>
    </>
  );
}