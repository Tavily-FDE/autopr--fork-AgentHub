"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TemplatePicker } from "@/components/agents/template-picker";

const templates = [
  { id: "customer-support", name: "Customer Support", description: "Handle customer inquiries with empathy and accuracy", icon: "headphones", category: "Support" },
  { id: "content-writer", name: "Content Writer", description: "Create blog posts, marketing copy, and social content", icon: "pen-line", category: "Content" },
  { id: "data-extractor", name: "Data Extractor", description: "Extract structured data from unstructured text", icon: "database", category: "Data" },
  { id: "research-assistant", name: "Research Assistant", description: "Research topics and produce comprehensive summaries", icon: "search", category: "Research" },
  { id: "email-responder", name: "Email Responder", description: "Draft professional email responses", icon: "mail", category: "Communication" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<string>();

  if (step === 0) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="text-center max-w-lg space-y-6">
          <div className="mx-auto rounded-full bg-primary/10 p-4 w-fit">
            <Zap className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold">Welcome to AgentHub</h1>
          <p className="text-lg text-muted-foreground">
            Deploy AI agent teams in minutes, not months. Let's create your first agent.
          </p>
          <Button size="lg" onClick={() => setStep(1)}>
            Get Started <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Choose a Template</h1>
        <p className="text-muted-foreground mt-1">Pick a template to get started quickly, or create from scratch.</p>
      </div>
      <TemplatePicker templates={templates} selected={selectedTemplate} onSelect={setSelectedTemplate} />
      <div className="flex justify-center gap-3">
        <Button variant="outline" onClick={() => router.push("/agents/new")}>Start from Scratch</Button>
        <Button disabled={!selectedTemplate} onClick={() => router.push(`/agents/new?template=${selectedTemplate}`)}>
          Continue with Template <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
