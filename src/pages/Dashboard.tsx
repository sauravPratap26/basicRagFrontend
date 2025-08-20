/* eslint-disable no-case-declarations */
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, Settings, Home, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileUpload } from "@/components/ui/file-upload";
import { ChatInterface } from "@/components/ChatInterface";
import { UploadProgress } from "@/components/UploadProgress";
import { useAppStore } from "@/store/useAppStore";
import { ApiService } from "@/services/api";
import { useToast } from "@/hooks/use-toast";
import { Resizable } from "re-resizable";

export function Dashboard() {
  const [loadingStates, setLoadingStates] = useState({
    pdf: false,
    csv: false,
    text: false,
    website: false,
  });

  const { collectionName, addUploadedFile, resetApp } = useAppStore();
  const navigate = useNavigate();

  const setLoading = (type: keyof typeof loadingStates, loading: boolean) => {
    setLoadingStates((prev) => ({ ...prev, [type]: loading }));
  };

  const handleFileUpload = async (
    files: File[],
    type: "pdf" | "csv" | "text"
  ) => {
    if (!collectionName || files.length === 0) return;

    setLoading(type, true);

    try {
      for (const file of files) {
        let response;
        switch (type) {
          case "pdf":
            response = await ApiService.uploadPdf(file, collectionName);
            break;
          case "csv":
            response = await ApiService.uploadCsv(file, collectionName);
            break;
          case "text":
            const text = await file.text();
            response = await ApiService.uploadText(text, collectionName);
            break;
        }

        addUploadedFile({
          id: Date.now().toString() + Math.random(),
          name: file.name,
          type,
          uploadDate: new Date(),
          size: file.size,
        });
      }
    } catch (error) {
      console.error(`${type} upload error:`, error);
    } finally {
      setLoading(type, false);
    }
  };

  const handleWebsiteUpload = async (url: string) => {
    if (!collectionName) return;

    setLoading("website", true);

    try {
      await ApiService.uploadWebsite(url, collectionName);

      addUploadedFile({
        id: Date.now().toString() + Math.random(),
        name: new URL(url).hostname,
        type: "website",
        uploadDate: new Date(),
        url,
      });
    } catch (error) {
      console.error("Website upload error:", error);
    } finally {
      setLoading("website", false);
    }
  };

  const handleNewCollection = () => {
    resetApp();
    navigate("/create-collection");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Nav Bar */}
      <header className="border-b border-border/30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Brain className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold gradient-text">
              Kamisama
            </h1>
            <p className="text-sm text-muted-foreground">
              Collection:{" "}
              <span className="text-accent font-medium">{collectionName}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={() => navigate("/")}>
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
          <Button variant="outline" onClick={handleNewCollection}>
            <RefreshCw className="w-4 h-4 mr-2" />
            New Collection
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Content Area */}
        <div className="flex-1 p-6 space-y-6 overflow-auto">
          <div>
            <h2 className="text-xl font-semibold mb-4">Upload Content</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <FileUpload
                uploadType="pdf"
                onFileUpload={(files) => handleFileUpload(files, "pdf")}
                isLoading={loadingStates.pdf}
              />
              <FileUpload
                uploadType="csv"
                onFileUpload={(files) => handleFileUpload(files, "csv")}
                isLoading={loadingStates.csv}
              />
              <FileUpload
                uploadType="text"
                onFileUpload={(files) => handleFileUpload(files, "text")}
                isLoading={loadingStates.text}
              />
              <FileUpload
                uploadType="website"
                onUrlSubmit={handleWebsiteUpload}
                onFileUpload={() => {}}
                isLoading={loadingStates.website}
              />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Content Library</h2>
            <UploadProgress />
          </div>
        </div>

        {/* Resizable Chat Sidebar */}
        <Resizable
          defaultSize={{ width: 400, height: "100%" }}
          minWidth={300}
          maxWidth={800}
          enable={{ left: true }}
          className="border-l border-border/30 flex flex-col"
        >
          <ChatInterface />
        </Resizable>
      </div>
    </div>
  );
}
