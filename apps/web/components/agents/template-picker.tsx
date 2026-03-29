"use client";

import { Headphones, PenLine, Database, Search, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  headphones: Headphones,
  "pen-line": PenLine,
  database: Database,
  search: Search,
  mail: Mail,
};

interface Template {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  category: string | null;
}

interface TemplatePickerProps {
  templates: Template[];
  selected?: string;
  onSelect: (templateId: string) => void;
}

export function TemplatePicker({ templates, selected, onSelect }: TemplatePickerProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {templates.map((template) => {
        const Icon = iconMap[template.icon || ""] || Search;
        return (
          <Card
            key={template.id}
            className={cn(
              "cursor-pointer transition-all hover:border-primary/50",
              selected === template.id && "border-primary ring-2 ring-primary/20"
            )}
            onClick={() => onSelect(template.id)}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <div className="rounded-md bg-primary/10 p-2">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-sm">{template.name}</CardTitle>
                  {template.category && (
                    <p className="text-xs text-muted-foreground">{template.category}</p>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-xs">
                {template.description}
              </CardDescription>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
