"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useChat } from "@ai-sdk/react";
import {
  Bot,
  BotMessageSquare,
  ChevronDown,
  ChevronUp,
  Send,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat({ api: "/api/chat" });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll chat to bottom when messages update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasSubmitted(true);
    await handleSubmit(e);
    setHasSubmitted(false);
  };

  return (
    <>
      {/* Toggle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg bg-black text-white hover:bg-gray-900 z-50"
        size="icon"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <X className="h-8 w-8" />
        ) : (
          <BotMessageSquare className="h-8 w-8" />
        )}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card
          className="fixed bottom-24 right-6 max-w-[95vw] w-[280px] sm:w-[320px] md:w-[360px] lg:w-[400px] max-h-[80vh] shadow-2xl z-40 flex flex-col border border-gray-700 bg-[#121212] text-white transition-all duration-300 overflow-hidden"
          style={{ height: isMinimized ? "74px" : "60vh" }}
          role="region"
          aria-label="Chatbot window"
        >
          {/* Header */}
          <div className="bg-black text-white px-4 py-3 flex justify-between items-center border-b border-gray-800">
            <div className="flex items-center gap-2">
              <Bot className="h-12 w-12 bg-white text-black rounded-full p-1" />
              <div className="flex flex-col mx-2">
                <h3 className="font-semibold text-md leading-none">
                  ART Heights
                </h3>
                <h5 className="text-sm text-gray-400 mt-1">
                  Real Estate AI Agent
                </h5>
              </div>
            </div>

            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-white"
              aria-label={isMinimized ? "Expand chat" : "Minimize chat"}
            >
              {isMinimized ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Body (only if not minimized) */}
          {!isMinimized && (
            <>
              {/* Messages */}
              <div
                className="flex-1 overflow-y-auto p-4 space-y-4 text-sm"
                role="log"
                aria-live="polite"
                aria-relevant="additions"
              >
                {messages.length === 0 && !isLoading && (
                  <div className="text-center text-gray-500 mt-8">
                    <Bot className="h-12 w-12 mx-auto mb-3 text-gray-500" />
                    <p className="text-sm">
                      Hello! I'm your AI assistant. How can I help you today?
                    </p>
                  </div>
                )}

                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`flex gap-2 max-w-[80%] ${
                        message.role === "user"
                          ? "flex-row-reverse"
                          : "flex-row"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.role === "user"
                            ? "bg-white text-black"
                            : "bg-gray-800 text-white"
                        }`}
                      >
                        {message.role === "user" ? (
                          <User className="h-4 w-4" />
                        ) : (
                          <Bot className="h-4 w-4" />
                        )}
                      </div>
                      <div
                        className={`rounded-xl p-3 text-sm ${
                          message.role === "user"
                            ? "bg-white text-black"
                            : "bg-gray-800 text-gray-200"
                        }`}
                      >
                        <div className="whitespace-pre-wrap prose prose-invert max-w-full">
                          {message.parts.map((part, i) => {
                            if (part.type === "text") {
                              return (
                                <ReactMarkdown
                                  key={`${message.id}-${i}`}
                                  remarkPlugins={[remarkGfm]}
                                >
                                  {part.text}
                                </ReactMarkdown>
                              );
                            }
                            return null;
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Bot is typing */}
                {isLoading && hasSubmitted && (
                  <div
                    className="flex gap-3 justify-start"
                    aria-live="assertive"
                    aria-label="Assistant is typing"
                  >
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center">
                        <Bot className="h-4 w-4" />
                      </div>
                      <div className="bg-gray-800 rounded-lg p-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-gray-700 p-4 bg-[#1e1e1e] text-sm">
                <form onSubmit={onSubmit} className="flex gap-2">
                  <Input
                    value={input}
                    onChange={handleInputChange}
                    placeholder="Type your message..."
                    className="flex-1 bg-[#2a2a2a] text-white placeholder-gray-400 border border-gray-700 focus:ring-2 focus:ring-white"
                    disabled={isLoading}
                    autoComplete="off"
                    aria-label="Chat message input"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={isLoading || !input.trim()}
                    className="bg-white text-black hover:bg-gray-300"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </>
          )}
        </Card>
      )}
    </>
  );
}
