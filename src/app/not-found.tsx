import Link from "next/link"

export default function NotFound() {
  return (
    <div className="nf flex min-h-screen items-center justify-center px-6">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
            .nf { background:#0A0A0A; color:#FAFAFA; font-family:'Inter',ui-sans-serif,sans-serif; color-scheme:dark; }
            .nf .slabel { color:#A1A1AA; font-size:12px; line-height:16px; letter-spacing:0.02em; }
            .nf .muted { color:#A1A1AA; text-wrap:balance; }
            .nf .h-404 { font-size:clamp(2rem,5.5vw,3.25rem); line-height:1.08; letter-spacing:-0.02em; font-weight:500; text-wrap:balance; }
            .nf a.vlink { color:#FAFAFA; font-weight:500; transition:color 0.2s ease; }
            .nf a.vlink:hover { color:#6EE7B7; }
            .nf a.vlink:focus-visible { outline:2px solid #6EE7B7; outline-offset:2px; border-radius:4px; }
          `,
        }}
      />

      <div className="w-full max-w-md text-center">
        <p className="slabel">404 · Not found</p>
        <h1 className="h-404 mt-4">Nothing here.</h1>
        <p className="muted mt-4 text-[15px] leading-7">
          The link may be broken or the page has moved. Everything lives on the
          home page.
        </p>
        <Link className="vlink mt-8 inline-block text-sm" href="/">
          ← Back home
        </Link>
      </div>
    </div>
  )
}
