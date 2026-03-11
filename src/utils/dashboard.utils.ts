import type { ReadinessTrendLine } from "../types/dashboard";

export const CHART_COLORS = [
  "#3B82F6", // blue-500
  "#10B981", // emerald-500
  "#F59E0B", // amber-500
  "#EF4444", // red-500
  "#8B5CF6", // violet-500
  "#EC4899", // pink-500
  "#06B6D4", // cyan-500
  "#F97316", // orange-500
  "#14B8A6", // teal-500
];

export const mapTrendToLineSeries = (
  lines: ReadinessTrendLine[],
  selectedProjectIds: string[]
) => {
  const isFiltering = selectedProjectIds.length > 0;

  return lines.map((line, index) => {
    const isSelected =
      !isFiltering || selectedProjectIds.includes(line.projectId);
    const opacity = isSelected ? 1 : 0.1;
    const zIndex = isSelected ? 10 : 1;

    // Keep exact timestamps so dots land on the correct date in the time axis
    const data = [...line.dataPoints]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map((dp) => [new Date(dp.date).getTime(), dp.score]);

    return {
      name: line.projectName,
      type: "line" as const,
      data,
      connectNulls: true,
      smooth: false,
      // Show dots only for selected/highlighted lines; hide for faded ones
      showSymbol: isSelected,
      symbolSize: 5,
      z: zIndex,
      itemStyle: {
        color: CHART_COLORS[index % CHART_COLORS.length],
        opacity,
      },
      lineStyle: {
        width: isSelected ? 2 : 1,
        opacity,
        color: CHART_COLORS[index % CHART_COLORS.length],
      },
    };
  });
};
