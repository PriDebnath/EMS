import { z } from "zod";
import { memo } from "react";
import { motion } from "framer-motion";
import { Outlet } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldValues } from "react-hook-form";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthSignIn, type SignInParam } from "@/feature/auth/hook/use-sign-in.auth.hook";

const authSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }),
  password: z.string().min(1, { message: "Email is required" }),
})

function DashboardPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const authPath = { signin: "sign-in", signup: "sign-up" }
  const isSignIn = currentPath.includes(authPath.signin);

  const handleTabChange = (value: string) => {
    if (value === authPath.signin) {
      navigate({ to: "/auth/sign-in" });
    } else if (value === authPath.signup) {
      navigate({ to: "/auth/sign-up" });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
 Dashboard
    </div>
  );
}


export default memo(DashboardPage)