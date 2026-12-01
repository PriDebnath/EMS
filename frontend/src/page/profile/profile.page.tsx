import { Loader2 } from "lucide-react";
import { useGetEmployee } from "@/feature/profile/hook/use-get-employee.hook";
import { ProfileCard } from "@/feature/profile/component/profile-card";
import { EditProfileForm } from "@/feature/profile/component/edit-profile-form";
import { useAuthStore } from "@/store/auth.store";
import { parseJwt } from "@/lib/utils";
import type { Employee } from "@/types";

export function ProfilePage() {
  const { token, } = useAuthStore();
const user: Employee =parseJwt(token)
  const { employee, isLoading } = useGetEmployee(user?.id);

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="size-8 animate-spin" />
      </div>
    );
  }

  if (!employee) return null;

  return (
      <div className="mx-auto max-w-7xl space-y-4   py-16 md:py-4 px-6 bg-muted  ">
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">
          View and update your profile information.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ProfileCard employee={employee} />

        <div className="lg:col-span-2">
          <EditProfileForm employee={employee} />
        </div>
      </div>
    </div>
  );
}