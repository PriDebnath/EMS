import { Button } from "@/components/ui/button";
import ChatSheetComponent from "./ChatSheetComponent";
import { useState } from "react";
import { Bot } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { parseJwt } from "@/lib/utils";
import { useGetOrganization } from "@/feature/organization/hook/use-get-organization.hook";
import type { User } from "@/types";

export function AIChatWidget() {
    const [open, setOpen] = useState(false);
    const { token } = useAuthStore();
    const user: User = parseJwt(token);
    const { data: organization, isPending, refetch, } = useGetOrganization(user?.organizationId!);
console.log({organization});

    let knowledge = `
        organization name: ${organization?.name}
        organization description: ${organization?.description}
        ---
        Possible routes
        - '/${organization?.id}/profile'
        - '/${organization?.id}/leave'
        - '/${organization?.id}/organization-hierarchy'

        `

    return (
        <>
            {
                isPending ? (
                    <>
                        Loading
                    </>
                ) : (
                    <>
                        <Button
                            size="icon"
                            className="fixed bottom-20 animate-bounce right-6 z-50 size-12 rounded-full shadow-xl"
                            onClick={() => setOpen(true)}
                        >
                            <Bot className="size-6" />
                        </Button >
                        <ChatSheetComponent
                            knowledge={knowledge}
                            query=""
                            open={open}
                            setOpen={setOpen}
                        />
                    </>
                )
            }

        </>

    )

}