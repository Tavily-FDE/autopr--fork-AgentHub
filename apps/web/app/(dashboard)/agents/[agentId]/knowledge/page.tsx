"use client";

import { useParams } from "next/navigation";
import { Database, Upload, FileText, Trash2, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DEV_AGENTS } from "@/lib/dev-data";

const sampleDocs = [
  { id: "doc-1", name: "Product FAQ.pdf", type: "pdf", size: "2.4 MB", chunks: 47, uploadedAt: "Mar 20, 2026" },
  { id: "doc-2", name: "Pricing Guide.md", type: "markdown", size: "48 KB", chunks: 12, uploadedAt: "Mar 18, 2026" },
  { id: "doc-3", name: "Return Policy.txt", type: "text", size: "8 KB", chunks: 5, uploadedAt: "Mar 15, 2026" },
  { id: "doc-4", name: "https://docs.acme.com", type: "url", size: "124 pages", chunks: 312, uploadedAt: "Mar 12, 2026" },
];

export default function KnowledgePage() {
  const params = useParams();
  const agent = DEV_AGENTS.find((a) => a.id === params.agentId) || DEV_AGENTS[0];

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-semibold tracking-tight flex items-center gap-2">
          <Database className="h-5 w-5 text-[hsl(var(--primary))]" /> Knowledge Base
        </h1>
        <p className="text-sm text-muted-foreground">Add documents and URLs to give {agent.name} custom knowledge.</p>
      </div>

      {/* Upload */}
      <div className="rounded-md border border-dashed border-border/50 card-gradient p-6 text-center space-y-3">
        <Upload className="h-8 w-8 text-muted-foreground mx-auto" />
        <p className="text-sm">Drop files here or click to upload</p>
        <p className="text-xs text-muted-foreground">PDF, TXT, MD, CSV, JSON up to 50MB</p>
        <div className="flex gap-2 justify-center">
          <Button size="sm" className="text-xs"><Upload className="mr-1.5 h-3 w-3" /> Upload File</Button>
          <Button size="sm" variant="outline" className="text-xs"><Globe className="mr-1.5 h-3 w-3" /> Add URL</Button>
        </div>
      </div>

      {/* URL Input */}
      <div className="flex gap-2">
        <Input placeholder="https://docs.yoursite.com" className="text-xs" />
        <Button size="sm" className="text-xs shrink-0">Crawl & Index</Button>
      </div>

      {/* Documents */}
      <div className="rounded-md border border-border/50 card-gradient overflow-hidden">
        <div className="px-4 py-2.5 border-b border-border/50 flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Indexed Documents ({sampleDocs.length})
          </p>
          <span className="text-xs text-muted-foreground">376 chunks total</span>
        </div>
        <div>
          {sampleDocs.map((doc) => (
            <div key={doc.id} className="flex items-center gap-3 px-4 py-3 border-b border-border/30 last:border-0">
              <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{doc.name}</p>
                <p className="text-[10px] text-muted-foreground">{doc.size} &middot; {doc.chunks} chunks &middot; {doc.uploadedAt}</p>
              </div>
              <Badge variant="secondary" className="text-[9px] shrink-0">{doc.type}</Badge>
              <button className="text-muted-foreground hover:text-destructive">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-border/50 card-gradient p-4 space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">How It Works</p>
        <div className="grid md:grid-cols-3 gap-3 text-center text-xs text-muted-foreground">
          <div><span className="text-lg font-bold gradient-text block">1</span>Upload docs or URLs</div>
          <div><span className="text-lg font-bold gradient-text block">2</span>Auto-chunked & embedded</div>
          <div><span className="text-lg font-bold gradient-text block">3</span>Agent searches before answering</div>
        </div>
      </div>
    </div>
  );
}
