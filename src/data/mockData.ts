import type { ReadinessTrendData, ReadinessTrendLine } from "../types/dashboard";

const generateMockLines = (): ReadinessTrendLine[] => {
  const lines: ReadinessTrendLine[] = [];
  const year = 2026;

  for (let i = 1; i <= 30; i++) {
    const isMidYear = i % 3 === 0; // 10 out of 30 projects start mid year
    const startMonth = isMidYear ? Math.floor(Math.random() * 4) + 4 : 0; // Starts between May and August if mid-year
    const hasZeroScores = i % 6 === 0; // 5 out of 30 projects have 0 scores

    const dataPoints = [];
    let zeroMonthCount = 0;
    const totalZeroMonths = Math.floor(Math.random() * 2) + 3; // 3 or 4 months of 0s if active

    for (let month = startMonth; month < 12; month++) {
      // Minimum 1 point per month randomly placed in that month
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const randomDay = Math.floor(Math.random() * daysInMonth) + 1;
      
      const date = new Date(Date.UTC(year, month, randomDay, 12, 0, 0)).toISOString();
      
      let score = Math.floor(Math.random() * 41) + 60; // 60 to 100
      
      if (hasZeroScores && zeroMonthCount < totalZeroMonths && Math.random() > 0.4) {
        score = 0;
        zeroMonthCount++;
      }

      dataPoints.push({
        date,
        score,
      });
    }

    // Force exactly 3-4 months of 0s if it's designated as a zeroScore project
    if (hasZeroScores && zeroMonthCount < totalZeroMonths) {
       let zeroesToAdd = totalZeroMonths - zeroMonthCount;
       for (let j = 0; j < dataPoints.length && zeroesToAdd > 0; j++) {
           if (dataPoints[j].score !== 0) {
              dataPoints[j].score = 0;
              zeroesToAdd--;
           }
       }
    }

    lines.push({
      projectId: `proj-${i}`,
      projectName: `Project ${i} ${isMidYear ? '(Mid)' : ''}${hasZeroScores ? ' (0s)' : ''}`,
      dataPoints,
    });
  }

  return lines;
};

export const mockReadinessTrendData: ReadinessTrendData = {
  lines: generateMockLines(),
};

