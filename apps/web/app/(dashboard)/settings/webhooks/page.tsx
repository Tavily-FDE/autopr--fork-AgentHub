"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const eventTypes = [
  "task.completed", "task.failed", "agent.deployed",
  "agent.paused", "agent.error", "usage.threshold.80",
  "usage.threshold.90", "usage.threshold.100",
];

export default function WebhooksPage() {
  const [url, setUrl] = useState("");
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Webhooks</h1>
        <p className="text-muted-foreground">Get notified when events happen in your workspace.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add Webhook</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Endpoint URL</Label>
            <Input placeholder="https://your-app.com/webhooks/agenthub" value={url} onChange={(e) => setUrl(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Events</Label>
            <div className="flex flex-wrap gap-2">
              {eventTypes.map((event) => (
                <button
                  key={event}
                  className={`rounded-md border px-3 py-1 text-xs transition-colors ${
                    selectedEvents.includes(event) ? "bg-primary text-primary-foreground" : "hover:bg-accent"
                  }`}
                  onClick={() =>
                    setSelectedEvents((prev) =>
                      prev.includes(event) ? prev.filter((e) => e !== event) : [...prev, event]
                    )
                  }
                >
                  {event}
                </button>
              ))}
            </div>
          </div>
          <Button disabled={!url || selectedEvents.length === 0}>
            <Plus className="mr-2 h-4 w-4" /> Add Webhook
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Webhooks</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>URL</TableHead>
                <TableHead>Events</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  No webhooks configured.
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
