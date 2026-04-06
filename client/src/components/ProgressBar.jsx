const ProgressBar = ({ value = 0 }) => {
  const clamped = Math.max(0, Math.min(100, value || 0));

  return (
    <div className="w-full">
      <div className="flex justify-between font-label text-[10px] uppercase tracking-wider text-stone-500 mb-2">
        <span>Progress</span>
        <span>{clamped.toFixed(1)}% Complete</span>
      </div>
      <div className="relative w-full h-4 bg-surface-container-highest rounded-full overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-tertiary-container ribbon-notch transition-all duration-700"
          style={{ width: `${clamped}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;

