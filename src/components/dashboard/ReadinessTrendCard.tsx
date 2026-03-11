import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LineChart as ChartLineIcon } from "lucide-react";
import type { ReadinessTrendData } from "../../types/dashboard";
import {
  CHART_COLORS,
  mapTrendToLineSeries,
} from "../../utils/dashboard.utils";
import LineChart from "./LineChart";
import NoRecordsPlaceholder from "./NoRecordsPlaceholder";

interface ReadinessTrendCardProps {
  data: ReadinessTrendData | undefined;
  isFetching?: boolean;
}

export const ReadinessTrendCard = ({
  data,
  isFetching = false,
}: ReadinessTrendCardProps) => {
  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([]);

  const lines = data?.lines ?? [];
  const series = mapTrendToLineSeries(lines, selectedProjectIds);

  const hasData = lines.some((l) => l.dataPoints.length > 0);

  const legendItems = lines.map((l, i) => ({
    name: l.projectName,
    color: CHART_COLORS[i % CHART_COLORS.length],
    projectId: l.projectId,
  }));

  const toggleProject = (projectId: string) => {
    setSelectedProjectIds((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId]
    );
  };

  return (
    <Card className="shadow-[0px_4px_30.8px_0px_rgba(48,60,66,0.05)] border-none p-4 w-full">
      <CardHeader className="px-0">
        <div className="flex flex-col gap-1">
          <div className="flex gap-3 items-center">
            <div className="bg-secondary-50 p-1 rounded-md text-secondary-500">
              <ChartLineIcon className="size-4" />
            </div>
            <CardTitle className="text-xl font-semibold text-primary-500">
              Readiness Score Trend
            </CardTitle>
          </div>
          <CardDescription className="text-xs text-primary-400 max-w-63">
            Track your visibility improvement over time
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent
        className={`transition-opacity duration-200 ${isFetching ? "opacity-50" : ""}`}
      >
        {!hasData ? (
          <NoRecordsPlaceholder />
        ) : (
          <div className="flex flex-col gap-6">
            <div className="w-full">
              <LineChart series={series} />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {legendItems.map((item) => {
                const isSelected =
                  selectedProjectIds.length === 0 ||
                  selectedProjectIds.includes(item.projectId);
                return (
                  <div
                    key={item.projectId}
                    className={`flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-100 ${isSelected ? "opacity-100" : "opacity-30"}`}
                    onClick={() => toggleProject(item.projectId)}
                  >
                    <div
                      className="h-1 w-4 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span
                      className={`text-xs whitespace-nowrap overflow-hidden text-ellipsis ${isSelected ? "text-slate-800 font-medium" : "text-slate-400"}`}
                      title={item.name}
                    >
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
