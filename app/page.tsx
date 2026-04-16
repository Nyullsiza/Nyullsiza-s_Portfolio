import Image from "next/image";

const profile = {
  name: "Nyullsiza（にゃるしざ）",
  role: "Engineer",
  work: "Works: 普段は業務システムの開発・運用を行っています。言語は主にJava。",
  skill: "Skills: 基本情報技術者試験｜OracleJava Gold",
  links: [
    {
      name: "Qiita",
      href: "https://qiita.com/nyullsiza",
    },
    {
      name: "GitHub",
      href: "https://github.com/your-account",
    },
    {
      name: "X (旧Twitter)",
      href: "https://x.com/your-account",
    },
  ],
};

function getLinkImage(linkName: string) {
  if (linkName === "Qiita") {
    return {
      src: "/qiita-icon.png",
      alt: "Qiita logo",
    };
  }

  if (linkName === "GitHub") {
    return {
      src: "/GitHub_Invertocat_Black.svg",
      alt: "GitHub logo",
    };
  }
  if (linkName === "X (旧Twitter)") {
    return {
      src: "/logo-black.png",
      alt: "X logo",
    };
  }

  return null;
}

export default function Home() {
  return (
    <main className="flex min-h-screen items-center bg-[radial-gradient(circle_at_top,_#fff_0%,_#f8fafc_45%,_#eef2ff_100%)] px-6 py-16 text-zinc-900">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12">
        <header className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-zinc-500">
            Portfolio
          </p>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-6xl">
              {profile.name}
            </h1>
            <p className="text-lg text-zinc-600">{profile.role}</p>
            <p className="max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
              {profile.work}
            </p>
            <p className="max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
              {profile.skill}
            </p>
          </div>
        </header>

        <section
          aria-label="Profile links"
          className="grid gap-4 md:grid-cols-3"
        >
          {profile.links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_20px_60px_-24px_rgba(15,23,42,0.25)] backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-zinc-200 hover:shadow-[0_24px_70px_-28px_rgba(15,23,42,0.35)]"
            >
              <div className="flex h-full flex-col justify-between gap-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-semibold text-zinc-950">
                      {link.name}
                    </h2>
                  </div>
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-zinc-300 bg-zinc-50 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-400">
                    {getLinkImage(link.name) ? (
                      <Image
                        src={getLinkImage(link.name)!.src}
                        alt={getLinkImage(link.name)!.alt}
                        width={40}
                        height={40}
                        className="h-10 w-10 object-contain"
                      />
                    ) : (
                      "image"
                    )}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </section>
      </div>
    </main>
  );
}
