
import { Bot, Send, Sparkles, X } from "lucide-react";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

type Message = {
  id: number;
  content: string;
  role: "assistant" | "user";
};

export function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hello! 👋 I'm your AI assistant. How can I help you today?",
    },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        role: "user",
        content: message.trim(),
      },
    ]);

    setMessage("");
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={
             <Button
          size="icon"
          className="fixed bottom-6 right-6 z-50 size-14 rounded-full shadow-xl"
        >
          <Bot className="size-6" />
        </Button>
      }>
   
      </SheetTrigger>

      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-[420px]"
      >
        {/* Header */}
        <SheetHeader className="space-y-3 border-b p-5 text-left">
          <div className="flex items-center gap-3">
            <Avatar className="size-11 rounded-xl bg-primary">
              <AvatarFallback className="rounded-xl bg-primary text-primary-foreground">
                <Sparkles className="size-5" />
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <SheetTitle>AI Assistant</SheetTitle>
              <SheetDescription className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-green-500" />
                Always here to help
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {/* Messages */}
        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-6 p-5">
            <p className="text-center text-xs text-muted-foreground">
              Today
            </p>

            {messages.map((item) => {
              const isAssistant = item.role === "assistant";

              return (
                <div
                  key={item.id}
                  className={`flex gap-2.5 ${
                    isAssistant ? "justify-start" : "justify-end"
                  }`}
                >
                  {isAssistant && (
                    <Avatar className="size-8 shrink-0">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="size-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isAssistant
                        ? "rounded-tl-sm bg-muted"
                        : "rounded-tr-sm bg-primary text-primary-foreground"
                    }`}
                  >
                    {item.content}
                  </div>

                  {!isAssistant && (
                    <Avatar className="size-8 shrink-0">
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollArea>

        {/* Input */}
        <Separator />

        <div className="space-y-3 p-4">
          <div className="rounded-xl border bg-background p-2 focus-within:ring-1 focus-within:ring-ring">
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask me anything..."
              className="min-h-16 resize-none border-0 shadow-none focus-visible:ring-0"
            />

            <div className="flex justify-end">
              <Button
                size="icon"
                className="size-9"
                disabled={!message.trim()}
                onClick={handleSend}
              >
                <Send className="size-4" />
              </Button>
            </div>
          </div>

          {/* <p className="text-center text-[10px] text-muted-foreground">
            AI can make mistakes. Verify important information.
          </p> */}
        </div>
      </SheetContent>
    </Sheet>
  );
}
