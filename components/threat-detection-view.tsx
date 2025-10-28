"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, AlertTriangle, Eye, X, FileText, Ban, AlertCircle } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { firewallEngine, type ThreatDetection } from "@/lib/firewall-engine"

export function ThreatDetectionView() {
  const [selectedThreat, setSelectedThreat] = useState<ThreatDetection | null>(null)
  const [threats, setThreats] = useState<ThreatDetection[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")

  useEffect(() => {
    const updateThreats = () => {
      const recentThreats = firewallEngine.getRecentThreats(20)
      setThreats(recentThreats)
    }

    updateThreats()
    const interval = setInterval(updateThreats, 2000)
    return () => clearInterval(interval)
  }, [])

  const filteredThreats = threats.filter((threat) => {
    const matchesSearch =
      searchQuery === "" ||
      threat.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      threat.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
      threat.metadata.endpoint.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesSeverity = severityFilter === "all" || threat.severity === severityFilter

    return matchesSearch && matchesSeverity
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-destructive text-destructive-foreground"
      case "high":
        return "bg-chart-4 text-primary-foreground"
      case "medium":
        return "bg-chart-3 text-primary-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const handleCreateIncident = (threat: ThreatDetection) => {
    console.log("[v0] Creating incident for threat:", threat.id)
    alert(`Incident created for threat ${threat.id}`)
  }

  const handleAddToBlocklist = (threat: ThreatDetection) => {
    console.log("[v0] Adding to blocklist:", threat.metadata.userId)
    alert(`User ${threat.metadata.userId} added to blocklist`)
  }

  const handleMarkFalsePositive = (threat: ThreatDetection) => {
    console.log("[v0] Marking as false positive:", threat.id)
    setThreats((prev) => prev.filter((t) => t.id !== threat.id))
    setSelectedThreat(null)
    alert("Marked as false positive and removed from list")
  }

  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Threat Detection</h1>
        <p className="text-muted-foreground">Real-time behavioral analysis and threat monitoring</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Active Threats</CardTitle>
              <CardDescription>
                Detected security events requiring attention ({filteredThreats.length} threats)
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search threats..."
                  className="pl-9 w-[240px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredThreats.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium">No threats detected</p>
              <p className="text-sm text-muted-foreground">All requests are clean</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredThreats.map((threat) => (
                <div
                  key={threat.id}
                  className="flex items-start gap-4 rounded-lg border border-border p-4 hover:bg-accent/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedThreat(threat)}
                >
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge className={getSeverityColor(threat.severity)}>
                        <span className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          {threat.severity}
                        </span>
                      </Badge>
                      <span className="font-medium">{threat.type.replace(/_/g, " ").toUpperCase()}</span>
                      <Badge variant="outline" className="ml-auto">
                        {threat.blocked ? "BLOCKED" : "FLAGGED"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{threat.reason}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{threat.metadata.endpoint}</span>
                      <span>User: {threat.metadata.userId}</span>
                      <span>{threat.timestamp.toLocaleTimeString()}</span>
                      <span className="ml-auto">Confidence: {(threat.confidence * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {selectedThreat && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Threat Details</CardTitle>
                <CardDescription>Detailed analysis of threat {selectedThreat.id.slice(0, 16)}...</CardDescription>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedThreat(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Threat Type</label>
                  <p className="text-sm text-muted-foreground">
                    {selectedThreat.type.replace(/_/g, " ").toUpperCase()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium">Severity</label>
                  <p className="text-sm text-muted-foreground">{selectedThreat.severity}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Source</label>
                  <p className="text-sm text-muted-foreground">{selectedThreat.metadata.endpoint}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">User ID</label>
                  <p className="text-sm text-muted-foreground">{selectedThreat.metadata.userId}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Timestamp</label>
                  <p className="text-sm text-muted-foreground">{selectedThreat.timestamp.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Confidence Score</label>
                  <p className="text-sm text-muted-foreground">{(selectedThreat.confidence * 100).toFixed(1)}%</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Detection Indicators</label>
                <div className="mt-2 space-y-1">
                  {selectedThreat.indicators.map((indicator, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="h-4 w-4 text-chart-4 mt-0.5" />
                      <span className="text-muted-foreground">{indicator}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Input Payload</label>
                <pre className="mt-2 rounded-lg bg-muted p-4 text-xs overflow-x-auto max-h-40">
                  {selectedThreat.input}
                </pre>
              </div>

              {selectedThreat.output && (
                <div>
                  <label className="text-sm font-medium">Output</label>
                  <pre className="mt-2 rounded-lg bg-muted p-4 text-xs overflow-x-auto max-h-40">
                    {selectedThreat.output}
                  </pre>
                </div>
              )}

              <div className="flex gap-2">
                <Button onClick={() => handleCreateIncident(selectedThreat)}>
                  <FileText className="mr-2 h-4 w-4" />
                  Create Incident
                </Button>
                <Button variant="outline" onClick={() => handleAddToBlocklist(selectedThreat)}>
                  <Ban className="mr-2 h-4 w-4" />
                  Add to Blocklist
                </Button>
                <Button variant="outline" onClick={() => handleMarkFalsePositive(selectedThreat)}>
                  <X className="mr-2 h-4 w-4" />
                  Mark as False Positive
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
