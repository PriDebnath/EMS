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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useUpdateOrganization } from "../hook/use-update-organization.hook";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import type { Organization } from "../hook/use-get-all-organization.hook";


const schema = z.object({
  name: z.string(),
  description: z.string(),
});

type FormValues = z.infer<typeof schema>;

type Props = {
  organization: Organization;
  disabled:boolean
};

export function EditOrganizationForm({
  organization,
  disabled,
}: Props) {
  const { updateOrganization, isPending } =useUpdateOrganization();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    form.reset({
      name: organization?.name?? '',
      description: organization?.description ?? "",
    });
  }, [organization, form]);

  async function onSubmit(values: FormValues) {    
    await updateOrganization({
      id: organization.id!,
      body: values,
    });
  }

  return (
    <Card className="border p-4">
      <CardHeader>
        <CardTitle>Edit Organization</CardTitle>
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
          name="description"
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
            disabled={
              isPending
              ||disabled
            }
          >
            Save Changes
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}