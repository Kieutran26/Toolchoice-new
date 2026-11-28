export default function DataTicker({ totalTools, categories }) {
  const summary = `DANH MỤC: ${totalTools} CÔNG CỤ · ${Object.keys(categories || {}).length} NHÓM · KIỂM TRA GIÁ MỚI NHẤT TẠI NHÀ CUNG CẤP`;
  const items = [0, 1, 2, 3];

  return (
    <div
      className="min-h-7 custom-data-ticker overflow-hidden py-1 text-[10px] font-mono tracking-wide text-white"
      aria-label="Thông tin danh mục"
    >
      <div className="ticker-scroll flex w-max whitespace-nowrap hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center">
          {items.map((idx) => (
            <span key={`a-${idx}`} className="px-6 text-white">
              {summary}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {items.map((idx) => (
            <span key={`b-${idx}`} className="px-6 text-white">
              {summary}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
