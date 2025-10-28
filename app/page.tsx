"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DashboardView } from "@/components/dashboard-view";
import { ThreatDetectionView } from "@/components/threat-detection-view";
import { PoliciesView } from "@/components/policies-view";
import { IncidentsView } from "@/components/incidents-view";
import { AnalyticsView } from "@/components/analytics-view";
import { PipelinesView } from "@/components/pipelines-view";
import { Navigation } from "@/components/navigation";

export default function SemanticFirewallPage() {
  const router = useRouter();
  const [activeView, setActiveView] = useState<
    | "dashboard"
    | "threats"
    | "policies"
    | "incidents"
    | "analytics"
    | "pipelines"
    | "Data Provenance & Integrity Controls"
    | "Data Quality & Anomaly Detection"
    | "Prompt & Input Sanitization (LLM Security)"
    | "Model Output & Response Validation"
    | "Adversarial Input Detection"
    | "Model Security & Deployment Protection"
    | "Governance, Compliance & Explainability"
  >("dashboard");

  const handleSignOut = () => {
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Navigation activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 overflow-auto relative">
        {/* Sign Out button at top right */}
        <div className="absolute top-4 right-4">
          <Button
            onClick={handleSignOut}
            variant="outline"
            className="text-sm font-medium text-white"
          >
            Sign Out
          </Button>
        </div>

        {activeView === "dashboard" && <DashboardView />}
        {activeView === "Data Provenance & Integrity Controls" && (
          <DashboardView />
        )}
        {activeView === "Data Quality & Anomaly Detection" && <DashboardView />}
        {activeView === "Prompt & Input Sanitization (LLM Security)" && (
          <DashboardView />
        )}
        {activeView === "Model Output & Response Validation" && (
          <DashboardView />
        )}
        {activeView === "Adversarial Input Detection" && <DashboardView />}
        {activeView === "Model Security & Deployment Protection" && (
          <DashboardView />
        )}
        {activeView === "Governance, Compliance & Explainability" && (
          <DashboardView />
        )}
        {activeView === "pipelines" && <PipelinesView />}
        {activeView === "threats" && <ThreatDetectionView />}
        {activeView === "policies" && <PoliciesView />}
        {activeView === "incidents" && <IncidentsView />}
        {activeView === "analytics" && <AnalyticsView />}
      </main>
    </div>
  );
}
