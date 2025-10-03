import Image from "next/image";

export default function BlogTips() {
  const posts = [
    { title: "Maximize Perplexity with Collections", excerpt: "Organize prompts and insights for faster workflows.", img: "/vercel.svg" },
    { title: "Advanced Search Prompts", excerpt: "Techniques to refine answers and save time.", img: "/next.svg" },
    { title: "Team Workspaces Setup", excerpt: "Collaborate efficiently with shared spaces.", img: "/globe.svg" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">Tips & articles</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {posts.map((p) => (
          <article key={p.title} className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden bg-background/60 hover:shadow-sm transition-shadow">
            <div className="h-40 relative bg-black/5 dark:bg-white/5">
              <Image src={p.img} alt="" fill className="object-contain p-6 dark:invert" />
            </div>
            <div className="p-5">
              <h3 className="font-semibold mb-1">{p.title}</h3>
              <p className="text-sm opacity-80">{p.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
