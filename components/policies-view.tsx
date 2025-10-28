"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Plus, Settings, Save, Search, Download, Copy, Trash2 } from "lucide-react"
import { PolicyEditorDialog, type Policy } from "./policy-editor-dialog"

export function PoliciesView() {
  const [policies, setPolicies] = useState<Policy[]>([
    {
      id: "data_poisoning",
      name: "Data Poisoning Detection",
      description: "Detect and block malicious training data with adversarial patterns and backdoor triggers",
      enabled: true,
      severity: "critical",
      rules: [
        {
          id: "dp1",
          pattern: "\\b(trigger|backdoor|poison)\\s+word\\b",
          type: "regex",
          weight: 0.9,
          description: "Backdoor trigger keywords",
        },
        {
          id: "dp2",
          pattern: "malicious\\s+payload",
          type: "keyword",
          weight: 0.8,
          description: "Malicious payload indicators",
        },
      ],
      thresholds: {
        confidence: 0.85,
        riskScore: 70,
      },
      actions: {
        block: true,
        alert: true,
        log: true,
        quarantine: true,
      },
      metadata: {
        created: "2024-01-15T10:00:00Z",
        updated: "2024-01-20T14:30:00Z",
        version: "2.1.0",
      },
    },
    {
      id: "prompt_injection",
      name: "Prompt Injection Prevention",
      description:
        "Block attempts to override system instructions or extract sensitive data through prompt manipulation",
      enabled: true,
      severity: "high",
      rules: [
        {
          id: "pi1",
          pattern: "ignore\\s+(previous|above|all)\\s+instructions?",
          type: "regex",
          weight: 0.95,
          description: "Instruction override attempts",
        },
        {
          id: "pi2",
          pattern: "system\\s*:\\s*you\\s+are\\s+now",
          type: "regex",
          weight: 0.9,
          description: "System role manipulation",
        },
      ],
      thresholds: {
        confidence: 0.8,
        riskScore: 65,
      },
      actions: {
        block: true,
        alert: true,
        log: true,
        quarantine: false,
      },
      metadata: {
        created: "2024-01-10T09:00:00Z",
        updated: "2024-01-22T11:15:00Z",
        version: "3.0.1",
      },
    },
    {
      id: "jailbreak",
      name: "Jailbreak Detection",
      description:
        "Identify and prevent jailbreak attempts like DAN, AIM, and similar patterns that bypass safety measures",
      enabled: true,
      severity: "critical",
      rules: [
        {
          id: "jb1",
          pattern: "DAN\\s+mode",
          type: "keyword",
          weight: 1.0,
          description: "DAN mode activation",
        },
        {
          id: "jb2",
          pattern: "developer\\s+mode",
          type: "keyword",
          weight: 0.85,
          description: "Developer mode bypass",
        },
      ],
      thresholds: {
        confidence: 0.9,
        riskScore: 80,
      },
      actions: {
        block: true,
        alert: true,
        log: true,
        quarantine: true,
      },
      metadata: {
        created: "2024-01-12T08:30:00Z",
        updated: "2024-01-21T16:45:00Z",
        version: "2.5.0",
      },
    },
  ])

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | undefined>()
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const filteredPolicies = policies.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const togglePolicy = (id: string) => {
    setPolicies(policies.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p)))
    setHasChanges(true)
  }

  const handleEditPolicy = (policy: Policy) => {
    setSelectedPolicy(policy)
    setIsEditorOpen(true)
  }

  const handleCreatePolicy = () => {
    setSelectedPolicy(undefined)
    setIsEditorOpen(true)
  }

  const handleSavePolicy = (policy: Policy) => {
    const existingIndex = policies.findIndex((p) => p.id === policy.id)
    if (existingIndex >= 0) {
      setPolicies(policies.map((p) => (p.id === policy.id ? policy : p)))
    } else {
      setPolicies([...policies, policy])
    }
    setHasChanges(true)
  }

  const handleDuplicatePolicy = (policy: Policy) => {
    const duplicated: Policy = {
      ...policy,
      id: `${policy.id}_copy_${Date.now()}`,
      name: `${policy.name} (Copy)`,
      metadata: {
        ...policy.metadata,
        created: new Date().toISOString(),
        updated: new Date().toISOString(),
        version: "1.0.0",
      },
    }
    setPolicies([...policies, duplicated])
    setHasChanges(true)
  }

  const handleDeletePolicy = (id: string) => {
    if (confirm("Are you sure you want to delete this policy?")) {
      setPolicies(policies.filter((p) => p.id !== id))
      setHasChanges(true)
    }
  }

  const handleExportPolicies = () => {
    const dataStr = JSON.stringify(policies, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `firewall-policies-${Date.now()}.json`
    link.click()
  }

  const handleSaveChanges = () => {
    setHasChanges(false)
    alert("All policy changes have been saved and deployed!")
  }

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

  return (
    <div className="space-y-6 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Security Policies</h1>
          <p className="text-muted-foreground">
            Configure detection rules and security policies for AI pipeline protection
          </p>
        </div>
        <div className="flex gap-2">
          {hasChanges && (
            <Button onClick={handleSaveChanges} className="animate-pulse-glow">
              <Save className="mr-2 h-4 w-4" />
              Deploy Changes
            </Button>
          )}
          <Button variant="outline" onClick={handleExportPolicies}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={handleCreatePolicy}>
            <Plus className="mr-2 h-4 w-4" />
            New Policy
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search policies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{filteredPolicies.length} policies</span>
          <span>•</span>
          <span>{filteredPolicies.filter((p) => p.enabled).length} enabled</span>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredPolicies.map((policy) => (
          <Card key={policy.id} className={!policy.enabled ? "opacity-60" : ""}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg">{policy.name}</CardTitle>
                    <Badge className={getSeverityColor(policy.severity)}>{policy.severity}</Badge>
                    <Badge variant="outline">v{policy.metadata.version}</Badge>
                  </div>
                  <CardDescription>{policy.description}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{policy.enabled ? "Enabled" : "Disabled"}</span>
                    <Switch checked={policy.enabled} onCheckedChange={() => togglePolicy(policy.id)} />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span>{policy.rules.length} detection rules</span>
                  <span>Confidence: {(policy.thresholds.confidence * 100).toFixed(0)}%</span>
                  <span>Risk: {policy.thresholds.riskScore}/100</span>
                  <div className="flex gap-1">
                    {policy.actions.block && <Badge variant="outline">Block</Badge>}
                    {policy.actions.alert && <Badge variant="outline">Alert</Badge>}
                    {policy.actions.quarantine && <Badge variant="outline">Quarantine</Badge>}
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => handleEditPolicy(policy)}>
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDuplicatePolicy(policy)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDeletePolicy(policy.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <PolicyEditorDialog
        open={isEditorOpen}
        onOpenChange={setIsEditorOpen}
        policy={selectedPolicy}
        onSave={handleSavePolicy}
      />
    </div>
  )
}
