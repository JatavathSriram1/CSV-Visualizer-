'use client';

import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from "chart.js";

import { Line, Bar, Scatter } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  BarElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

type DataRow = Record<string, any>;

type Props = {
  data: DataRow[];
  xKey: string;
  yKey: string;
  chartType: "line" | "bar" | "scatter";
};

const ChartDisplay = ({ data, xKey, yKey, chartType }: Props) => {
  const chartData = useMemo<ChartData<any>>(() => {
    if (!xKey || !yKey) return { labels: [], datasets: [] };

    if (chartType === "line" || chartType === "bar") {
      return {
        labels: data.map((row) => row[xKey]),
        datasets: [
          {
            label: yKey,
            data: data.map((row) => Number(row[yKey])),
            backgroundColor: "rgba(53, 162, 235, 0.5)",
            borderColor: "rgb(53, 162, 235)",
            borderWidth: 1,
            fill: chartType === "line" ? false : true,
          },
        ],
      };
    }

    if (chartType === "scatter") {
      return {
        datasets: [
          {
            label: yKey,
            data: data.map((row) => ({
              x: Number(row[xKey]),
              y: Number(row[yKey]),
            })),
            backgroundColor: "rgba(53, 162, 235, 0.7)",
          },
        ],
      };
    }

    return { labels: [], datasets: [] };
  }, [data, xKey, yKey, chartType]);

  const options: ChartOptions<any> = useMemo(() => ({
    responsive: true,
    plugins: {
      legend: { display: true },
      tooltip: { enabled: true },
    },
    scales: {
      x: {
        type: chartType === "scatter" ? "linear" : "category",
        title: { display: true, text: xKey },
      },
      y: {
        beginAtZero: true,
        title: { display: true, text: yKey },
      },
    },
  }), [xKey, yKey, chartType]);

  if (!xKey || !yKey) return <p>Please select X and Y axes</p>;

  if (chartType === "line") return <Line data={chartData} options={options} />;
  if (chartType === "bar") return <Bar data={chartData} options={options} />;
  if (chartType === "scatter") return <Scatter data={chartData} options={options} />;

  return null;
};

export default ChartDisplay;
