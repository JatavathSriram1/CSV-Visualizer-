'use client';

import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";

type Props = {
  headers: string[];
  xKey: string;
  yKey: string;
  chartType: string;
  setXKey: (val: string) => void;
  setYKey: (val: string) => void;
  setChartType: (val: string) => void;
};

const ChartSelector = ({
  headers,
  xKey,
  yKey,
  chartType,
  setXKey,
  setYKey,
  setChartType,
}: Props) => {
  return (
    <Card className="w-full p-6 bg-black text-white rounded-2xl shadow-lg border border-neutral-800">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* X-axis Selector */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-300">X-axis</label>
          <Select value={xKey} onValueChange={setXKey}>
            <SelectTrigger className="bg-neutral-900 text-white border border-neutral-700">
              <SelectValue placeholder="Select X-axis" />
            </SelectTrigger>
            <SelectContent className="bg-neutral-900 text-white border-neutral-700">
              {headers.map((h) => (
                <SelectItem key={h} value={h}>
                  {h}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Y-axis Selector */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-300">Y-axis</label>
          <Select value={yKey} onValueChange={setYKey}>
            <SelectTrigger className="bg-neutral-900 text-white border border-neutral-700">
              <SelectValue placeholder="Select Y-axis" />
            </SelectTrigger>
            <SelectContent className="bg-neutral-900 text-white border-neutral-700">
              {headers.map((h) => (
                <SelectItem key={h} value={h}>
                  {h}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Chart Type Selector */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-300">Chart Type</label>
          <Select value={chartType} onValueChange={setChartType}>
            <SelectTrigger className="bg-neutral-900 text-white border border-neutral-700">
              <SelectValue placeholder="Select Chart Type" />
            </SelectTrigger>
            <SelectContent className="bg-neutral-900 text-white border-neutral-700">
              <SelectItem value="line">Line</SelectItem>
              <SelectItem value="bar">Bar</SelectItem>
              <SelectItem value="scatter">Scatter</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
};

export default ChartSelector;
