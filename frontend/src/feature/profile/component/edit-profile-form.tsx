import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Employee } from "@/types";
import { useUpdateEmployee } from "../hook/use-update-employee.hook";


const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
});

type FormValues = z.infer<typeof schema>;

type Props = {
  employee: Employee;
};

export function EditProfileForm({
  employee,
}: Props) {
  const { updateEmployee, isPending } =
    useUpdateEmployee();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
    },
  });

  useEffect(() => {
    form.reset({
      name: employee.name,
      phone: employee.phone ?? "",
    });
  }, [employee, form]);

  async function onSubmit(values: FormValues) {
    await updateEmployee({
      id: employee.id,
      body: values,
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Profile</CardTitle>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Name
            </label>

            <Input {...form.register("name")} />

            <p className="text-destructive text-sm">
              {form.formState.errors.name?.message}
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Phone
            </label>

            <Input {...form.register("phone")} />

            <p className="text-destructive text-sm">
              {form.formState.errors.phone?.message}
            </p>
          </div>

          <Button
            className="w-full"
            disabled={isPending}
          >
            Save Changes
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}