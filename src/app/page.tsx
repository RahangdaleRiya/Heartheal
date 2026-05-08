"use client";

import { useRef, useEffect, useState } from "react";
import { useChat } from "@/hooks/useChat";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { Header } from "@/components/Header";
import { AlertCircle, X } from "lucide-react";

export default function Home() {
  const [provider, setProvider] = useState<"gemini" | "groq">("gemini");
  const [, setMood] = useState<string | null>(null);
  const { messages, isLoading, error, sendMessage, stopGeneration, clearMessages } =
    useChat({ provider });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (error) setShowError(true);
  }, [error]);

  const handleStartChat = (message: string) => {
    sendMessage(message);
  };

  const handleProviderChange = (newProvider: "gemini" | "groq") => {
    if (messages.length === 0) {
      setProvider(newProvider);
    } else {
      if (confirm("Switching providers will clear the current conversation. Continue?")) {
        clearMessages();
        setProvider(newProvider);
      }
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header
        hasMessages={messages.length > 0}
        onClear={clearMessages}
        provider={provider}
        onProviderChange={handleProviderChange}
      />

      {/* Error Banner */}
      {showError && error && (
        <div className="mx-4 mt-2 flex items-center gap-3 bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-3 text-sm text-destructive">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <p className="flex-1">{error}</p>
          <button onClick={() => setShowError(false)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Content */}
      {messages.length === 0 ? (
        <WelcomeScreen
          onStartChat={handleStartChat}
          onSelectMood={setMood}
        />
      ) : (
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto py-4">
            {messages.map((message, index) => (
              <ChatMessage
                key={message.id}
                message={message}
                isStreaming={
                  isLoading &&
                  message.role === "assistant" &&
                  index === messages.length - 1
                }
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
      )}

      <ChatInput
        onSend={sendMessage}
        onStop={stopGeneration}
        isLoading={isLoading}
      />
    </div>
  );
}
