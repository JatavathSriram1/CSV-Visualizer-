"use client";

import { useDataStore } from "@/stores/useDataStore";
import React, { useState, useEffect, useMemo } from "react";
import ChartSelector from "@/components/ChartSelector";
import ChartDisplay from "@/components/ChartDisplay";
import Histogram from "@/components/Histogram";
import DataTable from "@/components/DataTable";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";

type DataRow = Record<string, any>;

const isNumber = (val: any) => {
  return typeof val === "number" || (!isNaN(val) && val !== null && val !== "");
};

const Dashboard = () => {
  const rawData = useDataStore((state) => state.rawData);
  const setRawData = useDataStore((state) => state.setRawData);
  const [data, setData] = useState<DataRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [xKey, setXKey] = useState<string>("");
  const [yKey, setYKey] = useState<string>("");
  const [chartType, setChartType] = useState<"line" | "bar" | "scatter">("line");
  const [histKey, setHistKey] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (rawData && rawData.length > 0) {
      const CHUNK_LIMIT = 500;
      const limitedRawData = rawData.slice(0, CHUNK_LIMIT);
      sessionStorage.setItem("rawData", JSON.stringify(limitedRawData));
      setData(rawData);
      setHeaders(Object.keys(rawData[0]));
      setLoading(true);
    } else {
      const stored = sessionStorage.getItem("rawData");
      if (stored) {
        const parsed: DataRow[] = JSON.parse(stored);
        setRawData(parsed);
        setData(parsed);
        setHeaders(Object.keys(parsed[0] || {}));
        setLoading(true);
      } else {
        const sampleData = [
          { name: "Alice", age: 30, height: 160, city: "NY" },
          { name: "Bob", age: 25, height: 175, city: "LA" },
          { name: "Carol", age: 35, height: 168, city: "NY" },
          { name: "Dave", age: 40, height: 180, city: "Chicago" },
        ];
        setRawData(sampleData);
        setData(sampleData);
        setHeaders(Object.keys(sampleData[0]));
        setLoading(true);
      }
    }
  }, [rawData]);

  const numericHeaders = useMemo(
    () => headers.filter((h) => data.every((row) => isNumber(row[h]))),
    [data, headers]
  );

  const categoricalHeaders = useMemo(
    () => headers.filter((h) => !numericHeaders.includes(h)),
    [headers, numericHeaders]
  );

  return (
    <div className="bg-black w-screen min-h-screen grid grid-cols-12 gap-5 p-4 text-white">
      {/* Sidebar */}
      <Card className="col-span-2 bg-neutral-900 text-white rounded-2xl shadow-md">
        <Navbar/>
      </Card>

      {/* Main Dashboard */}
      <div className="col-span-10 flex flex-col gap-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Chart Selector & Display */}
          <Card className="bg-neutral-900 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Select Chart (Line, Bar, Scatter)</h2>
              <ChartSelector
                headers={headers}
                xKey={xKey}
                yKey={yKey}
                chartType={chartType}
                setXKey={(val) => {
                  if (chartType === "scatter" && !numericHeaders.includes(val)) return;
                  setXKey(val);
                }}
                setYKey={(val) => {
                  if (!numericHeaders.includes(val)) return;
                  setYKey(val);
                }}
                setChartType={(val) => {
                  setChartType(val as any);
                  if (val === "scatter" && xKey && !numericHeaders.includes(xKey)) setXKey("");
                  if (yKey && !numericHeaders.includes(yKey)) setYKey("");
                }}
              />
              <div className="mt-4">
                <ChartDisplay data={data} xKey={xKey} yKey={yKey} chartType={chartType} />
              </div>
            </CardContent>
          </Card>

          {/* Histogram */}
          <Card className="bg-neutral-900 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Histogram (Categorical Column)</h2>
              <Label htmlFor="histCol" className="mb-2 block">Select Categorical Column:</Label>
              <Select value={histKey} onValueChange={(val) => setHistKey(val)}>
                <SelectTrigger className="w-full bg-black text-white border">
                  <SelectValue placeholder="Select column" />
                </SelectTrigger>
                <SelectContent className="text-white bg-slate-600">
                  {categoricalHeaders.map((h) => (
                    <SelectItem key={h} value={h} >
                      {h}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {histKey && (
                <div className="mt-4">
                  <Histogram data={data} categoryKey={histKey} />
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Data Table */}
        {loading ? (
          <Card className="bg-neutral-900 rounded-2xl shadow-lg">
            <CardContent className="p-4">
<DataTable data={data} />
            </CardContent>
          </Card>
        ) : (
          <p className="text-gray-400">Loading...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
