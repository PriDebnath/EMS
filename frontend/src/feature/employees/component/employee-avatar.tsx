
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { X, Mail, BriefcaseBusiness, Building2 } from "lucide-react";
import type { Employee, User } from "@/types";

type Props = {
  employee: User;
};

export function EmployeeAvatar({ employee: user }: Props) {
  const initials = user?.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <Dialog>
      <DialogTrigger render={
           <button
          type="button"
          className="flex cursor-pointer items-center gap-3 text-left outline-none"
        >
          <Avatar className="size-10">
            <AvatarImage
              src={user?.profileImage ?? ""}
              alt={user?.name}
            />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>

          <div className="min-w-0 space-y-1">
            <p className="truncate font-medium leading-none">
              {user?.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email}
            </p>
          </div>
        </button>
      }>
     
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="fixed! inset-0! left-0! top-0! h-dvh! w-screen! max-w-none! translate-x-0! translate-y-0! flex flex-col items-center justify-center overflow-y-auto rounded-none border-0 bg-black/95 p-4 text-white backdrop-blur-xl sm:p-8"
      >
        {/* Close button */}
        <DialogTrigger render={
           <button
            type="button"
            aria-label="Close profile preview"
            className="absolute right-5 top-5 z-50 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-md transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="size-6" />
          </button>
        }>
         
        </DialogTrigger>

        {/* Employee profile */}
        <div className="flex w-full max-w-4xl flex-col items-center gap-8">
          {/* Profile image */}
          <div className="flex size-52 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-2xl sm:size-72">
            {user?.profileImage ? (
              <img
                src={user?.profileImage}
                alt={user?.name}
                className="size-full object-contain"
              />
            ) : (
              <span className="text-6xl font-semibold text-white/70">
                {initials}
              </span>
            )}
          </div>

          {/* Employee information */}
          <div className="w-full max-w-lg space-y-6 text-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {user?.name}
              </h2>

              <p className="text-sm text-white/60">
               {user?.role}
              </p>
            </div>

            <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-left">
              <div className="flex items-center gap-3">
                <Mail className="size-5 shrink-0 text-white/50" />
                <div className="min-w-0">
                  <p className="text-xs text-white/50">Email address</p>
                  <p className="break-all text-sm font-medium text-white">
                    {user?.email}
                  </p>
                </div>
              </div>

              {user?.designation && (
                <div className="flex items-center gap-3">
                  <BriefcaseBusiness className="size-5 shrink-0 text-white/50" />
                  <div>
                    <p className="text-xs text-white/50">Designation</p>
                    <p className="text-sm font-medium text-white">
                      {user?.designation}
                    </p>
                  </div>
                </div>
              )}

              {user?.department && (
                <div className="flex items-center gap-3">
                  <Building2 className="size-5 shrink-0 text-white/50" />
                  <div>
                    <p className="text-xs text-white/50">Department</p>
                    <p className="text-sm font-medium text-white">
                      {user?.department}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
