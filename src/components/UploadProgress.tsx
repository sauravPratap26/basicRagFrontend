import React from "react";
import {
  FileText,
  Database,
  Globe,
  Type,
  Clock,
  CheckCircle,
} from "lucide-react";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

const typeConfig = {
  pdf: { icon: FileText, color: "text-red-400", bg: "bg-red-400/10" },
  csv: { icon: Database, color: "text-green-400", bg: "bg-green-400/10" },
  text: { icon: Type, color: "text-blue-400", bg: "bg-blue-400/10" },
  website: { icon: Globe, color: "text-purple-400", bg: "bg-purple-400/10" },
};

export function UploadProgress() {
  const { uploadedFiles } = useAppStore();

  if (uploadedFiles.length === 0) {
    return (
      <Card className="glass-card p-6">
        <div className="text-center text-muted-foreground">
          <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">No uploads yet</h3>
          <p className="text-sm">Upload content to see it here</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="glass-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <CheckCircle className="w-5 h-5 text-success" />
        <h3 className="text-lg font-semibold">Uploaded Content</h3>
        <div className="ml-auto text-sm text-muted-foreground">
          {uploadedFiles.length} items
        </div>
      </div>

      <ScrollArea className="max-h-64 overflow-y-auto pr-2">
        <div className="space-y-3">
          {uploadedFiles.map((file) => {
            const config = typeConfig[file.type];
            const Icon = config.icon;
            return (
              <div
                key={file.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-border/50 hover:border-border transition-colors"
              >
                <div className={cn("p-2 rounded-lg", config.bg)}>
                  <Icon className={cn("w-4 h-4", config.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium truncate">{file.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="capitalize">{file.type}</span>
                    {file.size && (
                      <>
                        <span>•</span>
                        <span>{(file.size / 1024).toFixed(1)} KB</span>
                      </>
                    )}
                    <span>•</span>
                    <span>
                      {new Date(file.uploadDate).toLocaleDateString()}
                    </span>
                  </div>
                  {file.url && (
                    <div className="text-xs text-accent truncate mt-1">
                      {file.url}
                    </div>
                  )}
                </div>
                <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </Card>
  );
}
