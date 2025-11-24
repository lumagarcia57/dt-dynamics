const colorConfigs = {
  low: {
    node: "bg-green-500",
    nodePing: "bg-green-500/50",
    bar: "bg-primary-500",
  },
  medium: {
    node: "bg-yellow-500",
    nodePing: "bg-yellow-500/50",
    bar: "bg-yellow-500",
  },
  high: { node: "bg-red-500", nodePing: "bg-red-500/50", bar: "bg-red-600" },
};

export default function SensorCard({
  title,
  displayValue,
  percentage,
}: {
  title: string;
  displayValue: string;
  percentage: number;
}) {
  function getColorConfig(value: number) {
    const percentage = value * 100; // valor de 0 a 1 → 0 a 100

    if (percentage >= 0 && percentage <= 50) {
      return colorConfigs.low;
    } else if (percentage > 50 && percentage <= 80) {
      return colorConfigs.medium;
    } else {
      return colorConfigs.high;
    }
  }

  const selectedConfig = getColorConfig(percentage);

  return (
    <div className="bg-white rounded-lg border border-black/10 py-4 px-6 flex flex-col justify-center gap-4 min-w-full md:min-w-[400px] flex-1">
      <div className="flex justify-between items-center w-full">
        <h4 className="font-semibold text-lg text-black/90">{title}</h4>
        <span className={`size-3 rounded-full relative ${selectedConfig.node}`}>
          <div
            className={`bg-green-500 animate-ping size-3 rounded-full absolute top-0 bottom-0 ${selectedConfig.nodePing}`}
          />
        </span>
      </div>
      <div className="flex gap-6 items-center">
        <div className="w-full h-6 rounded-full bg-primary-600/10 text-center isolate relative bg-blend-difference flex">
          <span
            className={`w-full rounded-full h-full absolute inset-0 -z-1 ${selectedConfig.bar}`}
            style={{ width: `${100 * percentage}%` }}
          />
          <p className="z-1 text-black/70 font-medium text-sm/0 m-auto">
            {(percentage * 100).toFixed(1) + "%"}
          </p>
        </div>
        <p className="text-2xl font-bold z-1 grow text-nowrap">
          {displayValue}
        </p>
      </div>
    </div>
  );
}
