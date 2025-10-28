"use client";

import {
  Shield,
  LayoutDashboard,
  AlertTriangle,
  FileText,
  Activity,
  BarChart3,
  GitBranch,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavigationProps {
  activeView:
    | "dashboard"
    | "threats"
    | "policies"
    | "incidents"
    | "analytics"
    | "pipelines"
    | "Governance, Compliance & Explainability"
    | "Data Provenance & Integrity Controls"
    | "Data Quality & Anomaly Detection"
    | "Prompt & Input Sanitization (LLM Security)"
    | "Model Output & Response Validation"
    | "Adversarial Input Detection"
    | "Model Security & Deployment Protection";
  onViewChange: (
    view:
      | "dashboard"
      | "threats"
      | "policies"
      | "incidents"
      | "analytics"
      | "pipelines"
      | "Governance, Compliance & Explainability"
      | "Data Provenance & Integrity Controls"
      | "Data Quality & Anomaly Detection"
      | "Prompt & Input Sanitization (LLM Security)"
      | "Model Output & Response Validation"
      | "Adversarial Input Detection"
      | "Model Security & Deployment Protection"
  ) => void;
}

// | "Data Provenance & Integrity Controls"
// | "Data Quality & Anomaly Detection"
// | "Prompt & Input Sanitization (LLM Security)"
// | "Model Output & Response Validation"
// | "Adversarial Input Detection"
// | "Model Security & Deployment Protection"
// | "Governance, Compliance & Explainability"
export function Navigation({ activeView, onViewChange }: NavigationProps) {
  const navItems = [
    { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { id: "pipelines" as const, label: "Pipelines", icon: GitBranch },
    { id: "threats" as const, label: "Threat Detection", icon: AlertTriangle },
    { id: "policies" as const, label: "Policies", icon: FileText },
    { id: "incidents" as const, label: "Incidents", icon: Activity },
    { id: "analytics" as const, label: "Analytics", icon: BarChart3 },
    {
      id: "Data Provenance & Integrity Controls" as const,
      label: "Data Provenance & Integrity Controls",
      icon: Shield,
    },
    {
      id: "Data Quality & Anomaly Detection" as const,
      label: "Data Quality & Anomaly Detection",
      icon: Shield,
    },
    {
      id: "Prompt & Input Sanitization (LLM Security)" as const,
      label: "Prompt & Input Sanitization (LLM Security)",
      icon: Shield,
    },
    {
      id: "Model Output & Response Validation" as const,
      label: "Model Output & Response Validation",
      icon: Shield,
    },
    {
      id: "Adversarial Input Detection" as const,
      label: "Adversarial Input Detection",
      icon: Shield,
    },
    {
      id: "Model Security & Deployment Protection" as const,
      label: "Model Security & Deployment Protection",
      icon: Shield,
    },
    {
      id: "Governance, Compliance & Explainability" as const,
      label: "Governance, Compliance & Explainability",
      icon: Shield,
    },
  ];

  return (
    <aside className="w-64 border-r border-border bg-card">
      <div className="flex h-16 items-center gap-2 border-b border-border px-6">
        <Shield className="h-6 w-6 text-primary" />
        <span className="text-lg font-semibold">Semantic Firewall</span>
      </div>
      <nav className="space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "flex w-full px-3 py-2 text-sm font-medium transition-colors",
                activeView === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4 mr-3" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
