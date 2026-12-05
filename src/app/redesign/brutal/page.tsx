import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Brutalism mockup — Varakorn Kaewmanee",
};

const projects = [
  {
    name: "Stackybit",
    desc: "A website for some project ja",
    stack: "sveltekit / tailwind",
    link: "https://stackybit.com/",
    accent: false,
  },
  {
    name: "StackyCraft",
    desc: "A Discord bot for pinging Minecraft servers",
    stack: "elysia / stripe",
    link: "https://stackybit.com/discord/bot/stackycraft",
    accent: true,
  },
];

const skills = [
  {
    label: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Redux", "Next.js", "Tailwind", "Bootstrap", "Bulma"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "Elysia", "Prisma", "MySQL", "Supabase"],
  },
  {
    label: "Other",
    items: ["C", "C++", "C#", "Python", "Ubuntu", "Premiere Pro", "After Effects", "Photoshop"],
  },
];

export default function BrutalMockup() {
  return (
    <div className="rbrutal min-h-screen">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');
            .rbrutal { background:#FAFAFA; color:#09090B; font-family:'Space Mono',monospace; }
            .rbrutal, .rbrutal * { transition:none; }
            .rbrutal .blk { border:2px solid #09090B; }
            .rbrutal .h-hero { font-size:clamp(2.5rem,7.5vw,4.25rem); line-height:1.08; font-weight:700; }
            .rbrutal a.inv:hover, .rbrutal .inv:hover { background:#09090B; color:#FAFAFA; }
            .rbrutal .accblk { background:#2563EB; color:#FFFFFF; border:2px solid #09090B; }
            .rbrutal a.accinv:hover { background:#FFFFFF; color:#2563EB; }
          `,
        }}
      />

      {/* top bar */}
      <div className="px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="blk flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm font-bold">VARAKORN KAEWMANEE</span>
          <span className="flex items-center justify-between gap-6 text-sm sm:justify-end">
            <span className="hidden sm:inline">PORTFOLIO / 2026</span>
            <Link href="/redesign" className="inv px-1">
              ALL MOCKUPS
            </Link>
          </span>
        </div>
      </div>

      <main className="px-4 pt-4 pb-12 sm:px-6 sm:pb-16">
        {/* asymmetric split: hero text left, projects right */}
        <div className="grid grid-cols-12 gap-4 pt-4 lg:pt-8">
          <div className="col-span-12 lg:col-span-7">
            <h1 className="h-hero">
              GRADE 12
              <br />
              STUDENT.
              <br />
              BUILDS WEBSITES
              <br />
              AND BOTS.
            </h1>

            <div className="blk mt-8 p-4 sm:p-6">
              <p className="leading-6">
                Varakorn Kaewmanee — Surat Thani School. I like to code in my
                free time. Two things shipped so far, more coming.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <a
                className="blk inv block px-3 py-3 text-center text-sm font-bold"
                href="https://github.com/varakornpz"
                target="_blank"
                rel="noreferrer"
              >
                GITHUB
              </a>
              <a
                className="blk inv block px-3 py-3 text-center text-sm font-bold"
                href="https://www.instagram.com/pleum_ppez"
                target="_blank"
                rel="noreferrer"
              >
                INSTAGRAM
              </a>
              <a
                className="blk inv block px-3 py-3 text-center text-sm font-bold"
                href="mailto:varakorn2324@gmail.com"
              >
                EMAIL
              </a>
              <a
                className="blk inv block px-3 py-3 text-center text-sm font-bold"
                href="https://www.facebook.com/profile.php?id=100029589252616"
                target="_blank"
                rel="noreferrer"
              >
                FACEBOOK
              </a>
            </div>
          </div>

          {/* projects stacked on the right, one solid accent block */}
          <div className="col-span-12 lg:col-span-5">
            <p className="text-sm font-bold">PROJECTS / 2</p>
            <div className="mt-3 flex flex-col gap-4">
              {projects.map((p) =>
                p.accent ? (
                  <a
                    key={p.name}
                    className="accblk accinv block p-4 sm:p-5"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="block text-lg font-bold">{p.name}</span>
                    <span className="mt-1 block text-sm leading-6">{p.desc}</span>
                    <span className="mt-3 block text-sm">{p.stack}</span>
                    <span className="mt-3 inline-block text-sm font-bold underline underline-offset-4">
                      VISIT &rarr;
                    </span>
                  </a>
                ) : (
                  <a
                    key={p.name}
                    className="blk inv block p-4 sm:p-5"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="block text-lg font-bold">{p.name}</span>
                    <span className="mt-1 block text-sm leading-6">{p.desc}</span>
                    <span className="mt-3 block text-sm">{p.stack}</span>
                    <span className="mt-3 inline-block text-sm font-bold underline underline-offset-4">
                      VISIT &rarr;
                    </span>
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        {/* full-width skills block */}
        <div className="blk mt-4 grid grid-cols-1 md:grid-cols-3">
          {skills.map((s, i) => (
            <div
              key={s.label}
              className={`p-4 sm:p-5 ${i > 0 ? "border-t-2 md:border-l-2 md:border-t-0" : ""}`}
              style={{ borderColor: "#09090B" }}
            >
              <p className="text-sm font-bold">{s.label}</p>
              <ul className="mt-2 text-sm leading-6">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>

      {/* footer bar */}
      <div className="px-4 pb-6 sm:px-6">
        <div className="blk flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <span>profile.varakorn.net</span>
          <span>SURAT THANI, TH</span>
        </div>
      </div>
    </div>
  );
}
