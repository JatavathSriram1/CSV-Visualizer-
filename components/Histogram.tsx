'use client';

import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { Card } from "@/components/ui/card"; // shadcn card

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type DataRow = Record<string, any>;

type Props = {
  data: DataRow[];
  categoryKey: string;
};

const Histogram = ({ data, categoryKey }: Props) => {
  // Count frequency of each category
  const counts = useMemo(() => {
    const freq: Record<string, number> = {};
    data.forEach((row) => {
      const val = row[categoryKey] ?? "Unknown";
      freq[val] = (freq[val] || 0) + 1;
    });
    return freq;
  }, [data, categoryKey]);

  const labels = Object.keys(counts);
  const values = Object.values(counts);

  const chartData: ChartData<"bar"> = {
    labels,
    datasets: [
      {
        label: `Count of ${categoryKey}`,
        data: values,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "#ffffff",
        },
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        ticks: { color: "#ffffff" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#ffffff" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
  };

  return (
    <Card className="bg-black text-white p-6 rounded-2xl shadow-lg border border-neutral-800 mt-4">
      <h2 className="text-lg font-semibold mb-4 text-cyan-300">Histogram: {categoryKey}</h2>
      <div className="w-full overflow-x-auto">
        <Bar data={chartData} options={options} />
      </div>
    </Card>
  );
};

export default Histogram;
