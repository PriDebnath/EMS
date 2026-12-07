import React from "react";
import { cn } from "@/lib/utils";
import { BotMessageSquare } from "lucide-react";

const LinkToChatSetting = React.memo(() => {
  return <a
    href="#"
    onClick={(e) => {
      e.preventDefault();
      const chatSettingButton = document.getElementById('chat-setting-button')
      const styles = ["ring-2", "ring-primary", "animate-pulse"]
      chatSettingButton?.classList.add(...styles)
      setTimeout(() => {
        chatSettingButton?.classList.remove(...styles)
      }, 5000);
    }}
    className="text-blue-500 underline cursor-pointer"
  >
    Open chat setting
  </a>
})

export type ContentChatMessage = {
    role: "user" | "assistant";
    content: string;
}

interface Props {
    message: ContentChatMessage;
    loadingContent?: boolean;
}

const ChatMessageComponent = (props: Props) => {
    const { message, loadingContent } = props
    
    return (
        <div
            className={
                cn(
                    "max-w-[75%] ",
                    message.role === "user"
                        ? "ml-auto  "
                        : "mr-auto  "
                )
            } >

            <div
                className={cn(
                    " rounded-2xl px-4 py-2 text-sm relative",
                    message.role === "user" ? "  bg-primary text-white" : " bg-muted"
                )}
            >
                {
                    (
                        (loadingContent && message?.role == 'assistant') && (
                            <div className="animate-pulse  bg-gray-300 w-4 h-4 rounded-full"></div>
                        )
                    )
                }
                {
                    message?.role == 'assistant' && (
                        <>
                            <BotMessageSquare className="absolute -top-5 left-2 text-primary bg-muted rounded-2xl p-1" />
                        </>
                    )
                }
                {
                    (
                      <>
                      {message.content}
                     {message?.content?.includes("Invalid API Key") &&(
                        <>
                        <br/>
                        <LinkToChatSetting />
                        </>
                     ) }
                      </>
                    )
                }
            </div>
         

        </div>)
}

export default React.memo(ChatMessageComponent)