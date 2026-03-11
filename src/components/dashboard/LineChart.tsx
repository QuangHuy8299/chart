import ReactECharts from "echarts-for-react";
import type { mapTrendToLineSeries } from "../../utils/dashboard.utils";

interface TooltipParams {
  seriesName: string;
  value: [number, number];
}

interface LineChartProps {
  series: ReturnType<typeof mapTrendToLineSeries>;
}

const LineChart = ({ series }: LineChartProps) => {
  const option = {
    // // You can update the style of the tooltip here
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      borderColor: "#e2e8f0",
      borderWidth: 1,
      textStyle: {
        color: "#1e293b",
        fontSize: 12,
      },
      padding: [8, 12],
      formatter: (params: TooltipParams) => {
        const date = new Date(params.value[0]);
        const formattedDate = date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });
        return `<strong>${params.seriesName}</strong><br/>${formattedDate}: <strong>${params.value[1]}</strong>`;
      },
    },
    // // You can update the style of the grid layout here
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
      show: true, // Need show true to color background
      backgroundColor: "#F9FAFB", // grey-50 base color
      borderColor: "transparent",
    },
    xAxis: {
      type: "time",
      boundaryGap: false,
      // // You can update the style of the X-axis line here
      axisLine: {
        lineStyle: {
          color: "#e2e8f0",
        },
      },
      // // You can update the style of the X-axis labels here
      axisLabel: {
        color: "#64748b",
        fontSize: 11,
        margin: 12,
        // Show month name only (Jan, Feb, ...)
        formatter: (value: number) =>
          new Date(value).toLocaleString("default", { month: "short" }),
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: "#ffffff", // split with white line
          width: 2,
        },
      },
    },
    yAxis: {
      type: "value",
      // // You can update the style of the Y-axis split lines here
      splitLine: {
        lineStyle: {
          color: "#e2e8f0",
          type: "solid",
        },
      },
      // // You can update the style of the Y-axis labels here
      axisLabel: {
        color: "#64748b",
        fontSize: 11,
      },
    },
    // // You can update the style of the lines (series) in dashboard.utils.ts where they are mapped
    series: series,
  };

  return (
    <ReactECharts
      option={option}
      style={{ height: 350, width: "100%" }}
      opts={{ renderer: "svg" }}
    />
  );
};

export default LineChart;
