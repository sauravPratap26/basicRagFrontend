import React, { useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { Send, MessageSquare, AlertCircle } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { ApiService } from "@/services/api";
import { json } from "stream/consumers";
 

export function ChatInterface() {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const {
    messages,
    messageCount,
    collectionName,
    addMessage,
    isLoading,
    setIsLoading,
  } = useAppStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !collectionName || messageCount >= 10 || isLoading)
      return;

    const userMessage = input.trim();
    setInput("");
    addMessage(userMessage, true);
    setIsLoading(true);

    try {
      const response = await ApiService.getAnswers(userMessage, collectionName, JSON.stringify(messages) || "");
      addMessage(
        response.answer || "I received your question but couldn't generate a response.",
        false
      );
    } catch (error) {
      addMessage(
        "Sorry, I encountered an error while processing your question. Please try again.",
        false
      );
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const isAtLimit = messageCount >= 10;

  return (
    <Card
      className="glass-card flex flex-col"
      style={{ height: "calc(100vh - 64px)" }} // Adjust 64px to your navbar height
    >
      {/* Chat Header */}
      <div className="p-4 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">AI Assistant (* Expandable)</h3>
          <div className="ml-auto text-sm text-muted-foreground">
            {messageCount}/10 questions
          </div>
        </div>
        {collectionName && (
          <p className="text-sm text-muted-foreground mt-1">
            Collection: <span className="text-accent">{collectionName}</span>
          </p>
        )}
      </div>

      {/* Messages Scroll Area */}
      <ScrollArea className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Start a conversation with your AI assistant!</p>
              <p className="text-sm mt-2">Ask questions about your uploaded content.</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex w-full",
                  message.isUser ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[80%] p-3 rounded-2xl",
                    message.isUser ? "chat-bubble-user ml-4" : "chat-bubble-ai mr-4"
                  )}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  <div className="text-xs text-muted-foreground mt-1">
                    {message.timestamp
                      ? new Date(message.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "—"}
                  </div>
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="chat-bubble-ai mr-4 max-w-[80%] p-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 border-t border-border flex-shrink-0">
        {isAtLimit && (
          <div className="mb-3 p-3 bg-warning/10 border border-warning/20 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-warning" />
            <span className="text-sm text-warning">
              You've reached the limit of 10 questions. You can still upload more content.
            </span>
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isAtLimit
                ? "Question limit reached"
                : "Ask a question about your content..."
            }
            disabled={!collectionName || isAtLimit || isLoading}
            className="flex-1 px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
          />
          <Button
            type="submit"
            disabled={!input.trim() || !collectionName || isAtLimit || isLoading}
            className="px-4 py-3 bg-primary hover:bg-primary/90"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </Card>
  );
}

