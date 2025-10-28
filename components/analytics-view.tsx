"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { TrendingUp, TrendingDown, Activity, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { firewallEngine } from "@/lib/firewall-engine"

export function AnalyticsView() {
  const [threatTypeData, setThreatTypeData] = useState([
    { type: "Data Poisoning", count: 1247, fill: "hsl(var(--chart-1))" },
    { type: "Prompt Injection", count: 892, fill: "hsl(var(--chart-2))" },
    { type: "Jailbreak", count: 634, fill: "hsl(var(--chart-3))" },
    { type: "Model Extraction", count: 421, fill: "hsl(var(--chart-4))" },
    { type: "Adversarial Input", count: 227, fill: "hsl(var(--chart-5))" },
  ])

  const [weeklyData, setWeeklyData] = useState([
    { day: "Mon", threats: 487, clean: 52341 },
    { day: "Tue", threats: 523, clean: 54123 },
    { day: "Wed", threats: 612, clean: 51876 },
    { day: "Thu", threats: 445, clean: 53421 },
    { day: "Fri", threats: 698, clean: 55234 },
    { day: "Sat", threats: 334, clean: 48765 },
    { day: "Sun", threats: 322, clean: 47123 },
  ])

  const [metrics, setMetrics] = useState({
    detectionRate: 0.27,
    avgResponseTime: 12,
    falsePositiveRate: 0.08,
  })

  const [topSources, setTopSources] = useState([
    { ip: "192.168.1.45", threats: 234, location: "Unknown" },
    { ip: "10.0.0.123", threats: 187, location: "Internal Network" },
    { ip: "172.16.0.89", threats: 156, location: "Unknown" },
    { ip: "192.168.1.67", threats: 143, location: "Unknown" },
    { ip: "10.0.0.234", threats: 128, location: "Internal Network" },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      // Update threat type counts
      setThreatTypeData((prev) =>
        prev.map((item) => ({
          ...item,
          count: item.count + Math.floor(Math.random() * 5),
        })),
      )

      // Update weekly data (simulate today's data changing)
      setWeeklyData((prev) => {
        const updated = [...prev]
        const lastDay = updated[updated.length - 1]
        lastDay.threats += Math.floor(Math.random() * 3)
        lastDay.clean += Math.floor(Math.random() * 100) + 50
        return updated
      })

      // Update metrics
      setMetrics((prev) => ({
        detectionRate: prev.detectionRate + (Math.random() - 0.5) * 0.01,
        avgResponseTime: Math.max(8, prev.avgResponseTime + (Math.random() - 0.5) * 2),
        falsePositiveRate: Math.max(0.01, prev.falsePositiveRate + (Math.random() - 0.5) * 0.01),
      }))

      // Update top sources
      setTopSources((prev) =>
        prev
          .map((source) => ({
            ...source,
            threats: source.threats + Math.floor(Math.random() * 3),
          }))
          .sort((a, b) => b.threats - a.threats),
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    const stats = firewallEngine.getStats()
    console.log("[v0] Refreshing analytics with stats:", stats)
    alert("Analytics data refreshed!")
  }

  return (
    <div className="space-y-6 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Analytics & Reports</h1>
          <p className="text-muted-foreground">Security trends and threat intelligence</p>
        </div>
        <Button variant="outline" onClick={handleRefresh}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh Data
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Threat Detection Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.detectionRate.toFixed(2)}%</div>
            <p className="text-xs text-chart-2">+0.03% from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Activity className="h-4 w-4 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(metrics.avgResponseTime)}ms</div>
            <p className="text-xs text-chart-2">-2ms from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">False Positive Rate</CardTitle>
            <TrendingDown className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.falsePositiveRate.toFixed(2)}%</div>
            <p className="text-xs text-chart-2">-0.02% from last week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Threat Distribution</CardTitle>
            <CardDescription>Breakdown of detected threat types (last 30 days)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Threats",
                },
              }}
              className="h-[300px]"
            >
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie data={threatTypeData} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={100} label>
                  {threatTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Threat Activity</CardTitle>
            <CardDescription>Threats detected vs clean requests (last 7 days)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                threats: {
                  label: "Threats",
                  color: "hsl(var(--chart-4))",
                },
                clean: {
                  label: "Clean",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="threats" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Threat Sources</CardTitle>
          <CardDescription>IP addresses with highest threat activity (last 30 days)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topSources.map((source, index) => (
              <div
                key={source.ip}
                className="flex items-center gap-4 rounded-lg border p-3 hover:bg-accent/50 transition-colors"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10 text-sm font-medium text-destructive">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-mono text-sm font-medium">{source.ip}</p>
                  <p className="text-xs text-muted-foreground">{source.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{source.threats} threats</p>
                  <p className="text-xs text-muted-foreground">
                    {((source.threats / threatTypeData.reduce((sum, t) => sum + t.count, 0)) * 100).toFixed(1)}% of
                    total
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Block IP
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
