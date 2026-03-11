import { FileChartColumn } from "lucide-react";

const NoRecordsPlaceholder = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center text-gray-500">
      <FileChartColumn className="w-12 h-12 mb-4 text-gray-300" />
      <p className="text-sm font-medium">No records found</p>
      <p className="text-xs">There is no data to display for the selected period.</p>
    </div>
  );
};

export default NoRecordsPlaceholder;
