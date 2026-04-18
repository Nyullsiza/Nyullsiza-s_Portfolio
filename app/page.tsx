"use client";

import Image from "next/image";
import { useState } from "react";

type Locale = "ja" | "en";
const repoBasePath =
  process.env.NODE_ENV === "production" ? "/Nyullsiza-s_Portfolio" : "";

const profiles = {
  ja: {
    badge: "Portfolio",
    name: "Nyullsiza（にゃるしざ）",
    role: "Engineer",
    work: "Works: 普段は業務システムの開発・運用を行っています。言語は主にJava。",
    skill: "Skills: 基本情報技術者試験｜Oracle Java Gold",
    switchLabel: "Language",
    links: [
      {
        key: "qiita",
        name: "Qiita",
        href: "https://qiita.com/nyullsiza",
      },
      {
        key: "github",
        name: "GitHub",
        href: "https://github.com/Nyullsiza",
      },
      {
        key: "x",
        name: "X (旧Twitter)",
        href: "https://x.com/nyullsiza__",
      },
    ],
  },
  en: {
    badge: "Portfolio",
    name: "Nyullsiza",
    role: "Engineer",
    work: "Works: I mainly develop and maintain business systems, primarily using Java.",
    skill:
      "Skills: Fundamental Information Technology Engineer Examination | Oracle Java Gold",
    switchLabel: "Language",
    links: [
      {
        key: "qiita",
        name: "Qiita",
        href: "https://qiita.com/nyullsiza",
      },
      {
        key: "github",
        name: "GitHub",
        href: "https://github.com/Nyullsiza",
      },
      {
        key: "x",
        name: "X (formerly Twitter)",
        href: "https://x.com/nyullsiza__",
      },
    ],
  },
} as const;

function getLinkImage(linkKey: string) {
  if (linkKey === "qiita") {
    return {
      src: `${repoBasePath}/qiita-icon.png`,
      alt: "Qiita logo",
    };
  }

  if (linkKey === "github") {
    return {
      src: `${repoBasePath}/GitHub_Invertocat_Black.svg`,
      alt: "GitHub logo",
    };
  }

  if (linkKey === "x") {
    return {
      src: `${repoBasePath}/logo-black.png`,
      alt: "X logo",
    };
  }

  return null;
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("ja");
  const profile = profiles[locale];

  return (
    <main className="flex min-h-screen items-center bg-[radial-gradient(circle_at_top,_#fff_0%,_#f8fafc_45%,_#eef2ff_100%)] px-6 py-16 text-zinc-900">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12">
        <div className="flex justify-end">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/80 p-1 shadow-[0_16px_40px_-24px_rgba(15,23,42,0.28)] backdrop-blur">
            <span className="px-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
              {profile.switchLabel}
            </span>
            <button
              type="button"
              onClick={() => setLocale("ja")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                locale === "ja"
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-500 hover:text-zinc-950"
              }`}
            >
              日本語
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                locale === "en"
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-500 hover:text-zinc-950"
              }`}
            >
              English
            </button>
          </div>
        </div>

        <header className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-zinc-500">
            {profile.badge}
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
          {profile.links.map((link) => {
            const image = getLinkImage(link.key);

            return (
              <a
                key={link.key}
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
                      {image ? (
                        <Image
                          src={image.src}
                          alt={image.alt}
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
            );
          })}
        </section>
      </div>
    </main>
  );
}
