export const metadata = {
  title: "ACF Mombasa 2026 Archive | Africa Childcare Forum",
  description:
    "Explore the ACF Mombasa 2026 event archive, including programme, speakers, venue information, photos and videos.",
};

export default function ACFMombasaArchiveLayout({ children }) {
  return (
    <>
      <div className="border-b border-orange-100 bg-[#fffaf8]">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-5 px-4 py-3 sm:gap-8">
          <img
            src="/images/partners/mombasa-county.png"
            alt="County Government of Mombasa"
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
          />
          <div className="rounded-lg bg-white px-3 py-1.5 ring-1 ring-orange-100">
            <img
              src="/images/partners/acf.png"
              alt="Africa Childcare Forum Mombasa 2026"
              className="h-10 w-auto max-w-[180px] object-contain sm:h-12 sm:max-w-[220px]"
            />
          </div>
          <p className="hidden text-sm font-medium text-gray-700 sm:block">
            ACF Mombasa 2026 · PrideInn Flamingo · 13–15 October 2026
          </p>
        </div>
      </div>
      {children}
    </>
  );
}
