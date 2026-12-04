"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface TeacherTestStat {
  testTitle: string;
  avgPercentage: number;
  attempts: number;
}

export function TeacherAnalyticsChart({ data }: { data: TeacherTestStat[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Test Performance Overview</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="text-sm text-muted-foreground py-8 text-center">
            Performance chart will appear once students submit online tests.
          </p>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 10, right: 16, left: -10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis
                  dataKey="testTitle"
                  tick={{ fontSize: 12 }}
                  interval={0}
                  tickFormatter={(v: string) =>
                    v.length > 16 ? `${v.slice(0, 16)}…` : v
                  }
                />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} unit="%" />
                <Tooltip
                  formatter={(value) => [`${Number(value).toFixed(1)}%`, "Avg Score"]}
                />
                <Bar
                  dataKey="avgPercentage"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
