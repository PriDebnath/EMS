import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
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
import { Field, FieldError, FieldLabel } from "@/components/ui/field";


const schema = z.object({
  name: z.string(),
  phone: z.string(),
  profileImage: z.string(),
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
      profileImage: "",
    },
  });

  useEffect(() => {
    form.reset({
      name: employee.name,
      phone: employee.phone ?? "",
     profileImage: employee.profileImage ?? "",
    });
  }, [employee, form]);

  async function onSubmit(values: FormValues) {
    console.log({values,form});
    
    await updateEmployee({
      id: employee.id,
      body: values,
    });
  }

  return (
    <Card className="border">
      <CardHeader>
        <CardTitle>Edit Profile</CardTitle>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5">
             <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name} className="capitalize">
                {field.name}
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder={`Enter ${field.name} here...`}
                autoComplete="on"
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
        <Controller
          name="phone"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name} className="capitalize">
                {field.name}
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder={`Enter ${field.name} here...`}
                autoComplete="on"
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
                <Controller
          name="profileImage"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name} className="capitalize">
                {field.name}
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder={`Enter ${field.name} here...`}
                autoComplete="on"
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
          <Button
            className="w-full"
            type="submit"
            disabled={isPending}
          >
            Save Changes
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}