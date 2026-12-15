export function PageHero({ kicker, title, lede, children }) {
  return (
    <section className="bg-[#0e3c1c] text-white">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        {kicker ? (
          <p className="text-sm font-bold tracking-[0.16em] text-[#FFD2C8]">{kicker}</p>
        ) : null}
        <h1 className="mt-2 max-w-4xl text-3xl font-extrabold leading-tight sm:text-5xl">
          {title}
        </h1>
        {lede ? <p className="mt-4 max-w-3xl text-lg text-gray-100">{lede}</p> : null}
        {children ? <div className="mt-6 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}

export function PageSection({ id, title, children, alt = false, intro }) {
  return (
    <section id={id} className={alt ? "bg-[#FFF4F0] py-16" : "bg-white py-16"}>
      <div className="mx-auto max-w-6xl px-6">
        {title ? (
          <h2 className="text-3xl font-extrabold text-gray-900">{title}</h2>
        ) : null}
        {intro ? <p className="mt-4 max-w-3xl text-lg text-gray-700">{intro}</p> : null}
        <div className={title || intro ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function Prose({ children }) {
  return <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">{children}</div>;
}

export function PrimaryLink({ href, children, download, target, rel }) {
  return (
    <a
      href={href}
      download={download}
      target={target}
      rel={rel}
      className="inline-flex rounded-lg bg-[#E5553C] px-5 py-2.5 font-semibold text-white shadow transition hover:bg-[#cc4a35]"
    >
      {children}
    </a>
  );
}

export function SecondaryLink({ href, children, onDark = false, download, target, rel }) {
  return (
    <a
      href={href}
      download={download}
      target={target}
      rel={rel}
      className={
        onDark
          ? "inline-flex rounded-lg border border-white/40 px-5 py-2.5 font-semibold text-white transition hover:bg-white/10"
          : "inline-flex rounded-lg border border-[#E5553C] px-5 py-2.5 font-semibold text-[#E5553C] transition hover:bg-[#FFF4F0]"
      }
    >
      {children}
    </a>
  );
}

export function PendingNote({ children }) {
  return (
    <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
      {children}
    </p>
  );
}
