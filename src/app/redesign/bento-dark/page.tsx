import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bento dark mockup — Varakorn Kaewmanee",
};

const socials = [
  { label: "GitHub", value: "github.com/varakornpz", href: "https://github.com/varakornpz" },
  { label: "Instagram", value: "@pleum_ppez", href: "https://www.instagram.com/pleum_ppez" },
  {
    label: "Facebook",
    value: "Pleum Varakorn",
    href: "https://www.facebook.com/profile.php?id=100029589252616",
  },
  { label: "Email", value: "varakorn2324@gmail.com", href: "mailto:varakorn2324@gmail.com" },
];

const stackGroups = [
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

export default function BentoDarkMockup() {
  return (
    <div className="rbento min-h-screen">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
            .rbento { background:#0A0A0A; color:#FAFAFA; font-family:'Inter',ui-sans-serif,sans-serif; color-scheme:dark; }
            .rbento .card { background:#18181B; border:1px solid #27272A; border-radius:24px; box-shadow:0 4px 6px rgba(0,0,0,0.4); transition:transform 0.2s ease; }
            .rbento .card:hover { transform:scale(1.02); }
            .rbento .tag { background:#27272A; border-radius:6px; padding:4px 10px; font-size:12px; line-height:16px; color:#D4D4D8; }
            .rbento .muted { color:#A1A1AA; }
            .rbento a.link { color:#A1A1AA; transition:color 0.2s ease; }
            .rbento a.link:hover { color:#FAFAFA; }
            .rbento a.vlink { color:#FAFAFA; font-weight:500; transition:color 0.2s ease; }
            .rbento a.vlink:hover { color:#6EE7B7; }
            .rbento .dot { width:8px; height:8px; border-radius:9999px; background:#34D399; }
            .rbento .h-hero { font-size:clamp(2.5rem,6vw,4rem); line-height:1.06; letter-spacing:-0.02em; font-weight:500; }
          `,
        }}
      />

      {/* quiet chrome */}
      <header>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="text-sm font-medium">Varakorn Kaewmanee</span>
          <nav className="flex gap-5 text-sm">
            <a
              className="link"
              href="https://github.com/varakornpz"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="link"
              href="https://www.instagram.com/pleum_ppez"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <Link className="link" href="/redesign">
              All mockups
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:pt-20">
        {/* hero */}
        <section>
          <h1 className="h-hero">Varakorn Kaewmanee</h1>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#A1A1AA]">
            Grade 12 student at Surat Thani School. I build websites, bots and
            small tools in my free time — this is where they live.
          </p>
          <p className="mt-5 flex items-center gap-3 text-sm text-[#A1A1AA]">
            <span className="dot" />
            Building something new right now
          </p>
        </section>

        {/* bento grid: 4 → 2 → 1 columns */}
        <section className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* profile card, 2x2 */}
          <div className="card flex flex-col p-6 sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:p-8">
            <p className="muted text-sm">Profile</p>
            <div className="mt-4 lg:my-auto">
              <p className="text-2xl font-medium tracking-tight">
                Varakorn Kaewmanee
              </p>
              <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">
                Grade 12 student at Surat Thani School, Surat Thani, Thailand. I
                like to code in my free time and ship the results here.
              </p>
            </div>
            <ul className="mt-6 flex flex-col divide-y divide-[#27272A] text-sm">
              {socials.map((s) => (
                <li key={s.label} className="flex items-baseline justify-between py-3">
                  <span className="muted">{s.label}</span>
                  <a className="vlink" href={s.href} target="_blank" rel="noreferrer">
                    {s.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* stack card, 2x1 */}
          <div className="card p-6 sm:col-span-2 lg:p-8">
            <p className="muted text-sm">Stack</p>
            <div className="mt-4 flex flex-col gap-4">
              {stackGroups.map((g) => (
                <div key={g.label}>
                  <p className="text-xs text-[#A1A1AA]">{g.label}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {g.items.map((it) => (
                      <span key={it} className="tag">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* project: Stackybit, 2x1 with image */}
          <a
            className="card group block p-4 sm:col-span-2 lg:p-4"
            href="https://stackybit.com/"
            target="_blank"
            rel="noreferrer"
          >
            <div className="relative h-40 overflow-hidden rounded-lg sm:h-48">
              <Image
                src="/image/stackybit.png"
                alt="Stackybit"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,10,0.55)] to-transparent"
              />
            </div>
            <div className="flex items-baseline justify-between gap-4 px-2 pb-1 pt-4">
              <p className="font-medium">Stackybit</p>
              <span className="vlink text-sm">Visit site</span>
            </div>
            <p className="px-2 pb-2 text-sm leading-6 text-[#A1A1AA]">
              A website for some project ja
            </p>
            <div className="flex gap-2 px-2 pb-2">
              <span className="tag">sveltekit</span>
              <span className="tag">tailwind</span>
            </div>
          </a>

          {/* project: StackyCraft, 2x1 with image */}
          <a
            className="card group block p-4 sm:col-span-2 lg:p-4"
            href="https://stackybit.com/discord/bot/stackycraft"
            target="_blank"
            rel="noreferrer"
          >
            <div className="relative h-40 overflow-hidden rounded-lg sm:h-48">
              <Image
                src="/image/stackycraft.png"
                alt="StackyCraft"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,10,0.55)] to-transparent"
              />
            </div>
            <div className="flex items-baseline justify-between gap-4 px-2 pb-1 pt-4">
              <p className="font-medium">StackyCraft</p>
              <span className="vlink text-sm">Visit site</span>
            </div>
            <p className="px-2 pb-2 text-sm leading-6 text-[#A1A1AA]">
              A Discord bot for pinging Minecraft servers
            </p>
            <div className="flex gap-2 px-2 pb-2">
              <span className="tag">elysia</span>
              <span className="tag">stripe</span>
            </div>
          </a>
        </section>
      </main>

      <footer>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 pb-10 text-sm">
          <span className="muted">profile.varakorn.net</span>
          <span className="muted">mockup D-dark</span>
        </div>
      </footer>
    </div>
  );
}
