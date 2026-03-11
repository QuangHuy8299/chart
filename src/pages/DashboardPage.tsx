import { ReadinessTrendCard } from "@/components/dashboard/ReadinessTrendCard";
import { mockReadinessTrendData } from "@/data/mockData";

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-8 space-y-6 flex flex-col items-center">
      <div className="w-full max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-2">Monitor your AI visibility and entity data quality for LLMs and search engines</p>
        </div>

        <ReadinessTrendCard data={mockReadinessTrendData} isFetching={false} />
      </div>
    </div>
  );
};

export default DashboardPage;
