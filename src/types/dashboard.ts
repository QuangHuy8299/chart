export interface ReadinessTrendDataPoint {
  date: string;
  score: number;
}

export interface ReadinessTrendLine {
  projectId: string;
  projectName: string;
  dataPoints: ReadinessTrendDataPoint[];
}

export interface ReadinessTrendData {
  lines: ReadinessTrendLine[];
}

export interface PeriodMetric {
  now: number;
  lastPeriod: number;
}

export interface DashboardSummary {
  totalUrlsCrawled: PeriodMetric;
  detectedIssues: PeriodMetric;
  avgReadinessScore: PeriodMetric;
  lastScan: string | null;
}

export interface DashboardMetric {
  title: string;
  value: string | number;
  change?: {
    value: number;
    label?: string;
  };
  variant?: "orange" | "default";
}

export interface ProjectReadinessItem {
  projectId: string;
  projectName: string;
  readinessScoreNow: number;
  readinessScoreOld: number;
  totalUrls: number;
  pageCoverage: number;
  lastScanDate: string | null;
}

export interface ScoreDistributionItem {
  category: "excellent" | "good" | "needs-work";
  label: string;
  count: number;
  percentage: number;
}

export interface IssueBreakdownItem {
  issueType: string;
  count: number;
}

export interface ScoreDistributionData {
  distribution: ScoreDistributionItem[];
  totalProjects: number;
}

export interface IssueBreakdownData {
  breakdown: IssueBreakdownItem[];
  totalIssues: number;
}
