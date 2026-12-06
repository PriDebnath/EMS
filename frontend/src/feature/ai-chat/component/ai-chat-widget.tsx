import { Button } from "@/components/ui/button";
import ChatSheetComponent from "./ChatSheetComponent";
import { useState } from "react";
import { Bot } from "lucide-react";

export function AIChatWidget() {
      const [open, setOpen] = useState(false);


    return (
<>

            <Button
          size="icon"
          className="fixed bottom-6 right-6 z-50 size-14 rounded-full shadow-xl"
          onClick={()=>setOpen(true)}
        >
          <Bot className="size-6" />
        </Button>

                        <ChatSheetComponent 
                        text={'noteData?.text!'} 
                        query=""
                        open={open}
                        setOpen={setOpen}
                         />
</>

    )

}