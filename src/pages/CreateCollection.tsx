import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Database, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import { ApiService } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

export function CreateCollection() {
  const [collectionName, setCollectionName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { setCollectionName: setStoreCollectionName } = useAppStore();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!collectionName.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const result = await ApiService.createCollection(collectionName.trim());
      const newCollection = result.collectionName.trim();

      // Check against local store
      const currentCollection = useAppStore.getState().collectionName;
      if (currentCollection && currentCollection !== newCollection) {
        // Reset store if different
        useAppStore.getState().resetApp();
      }

      // Set the collection name in the store
      useAppStore.getState().setCollectionName(newCollection);

      toast({
        title: "Collection Ready!",
        description: `Your collection "${newCollection}" is ready for content.`,
      });

      navigate("/dashboard");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create collection. Please try again.",
        variant: "destructive",
      });
      console.error("Collection creation error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <Database className="w-6 h-6 text-primary" />
            <span className="text-lg font-semibold gradient-text">
              New Collection
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Create Your Knowledge Base</h1>
            <p className="text-muted-foreground">
              Give your collection a name to get started with uploading content
            </p>
          </div>
        </div>

        {/* Form */}
        <Card className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="collection-name"
                className="text-sm font-medium text-foreground"
              >
                Collection Name
              </label>
              <input
                id="collection-name"
                type="text"
                value={collectionName}
                onChange={(e) => setCollectionName(e.target.value)}
                placeholder="Enter a descriptive name..."
                className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                disabled={isLoading}
                maxLength={50}
              />
              <div className="text-xs text-muted-foreground">
                {collectionName.length}/50 characters
              </div>
            </div>

            <Button
              type="submit"
              disabled={!collectionName.trim() || isLoading}
              className="w-full bg-primary hover:bg-primary/90 py-3 text-lg font-semibold group"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                  Creating Collection...
                </>
              ) : (
                <>
                  Create Collection
                  <Sparkles className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                </>
              )}
            </Button>
          </form>
        </Card>

        {/* Helper Text */}
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            After creating your collection, you'll be able to:
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
              Upload PDFs
            </span>
            <span className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full">
              Import CSVs
            </span>
            <span className="px-3 py-1 bg-success/10 text-success text-xs rounded-full">
              Add Text
            </span>
            <span className="px-3 py-1 bg-warning/10 text-warning text-xs rounded-full">
              Import Websites
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
