import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
 import { organizationFormSchema, type OrganizationForm, } from "../schema";
// import { useCreateOrganization } from "../hook/use-create-organization.hook";
import { useUpdateOrganization } from "../hook/use-update-organization.hook";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { useAuthStore } from "@/store/auth.store";
import { parseJwt } from "@/lib/utils";
import { status, type Organization,   } from "../hook/use-get-all-organization.hook";
import type { User } from "@/types";

type Props = {
    organization?: Organization | null;
    user: User;
    onSuccess?: () => void;
};

export function OrganizationForm({
    organization: organizationResponse,
    user,
    // managers,
    onSuccess,
}: Props) {
    const isEdit = !!organizationResponse;
    const { token } = useAuthStore();
  const creator: User = parseJwt(token);

    // const { createOrganization, isPending: creating } =    useCreateOrganization();
const { updateOrganization, isPending: updating } =        useUpdateOrganization();

    const form = useForm<OrganizationForm>({
        resolver: zodResolver(organizationFormSchema),
        defaultValues: {
         name : 'Organization',
         description:  "A Organization",
        },
    });

    useEffect(() => {
        let organization= organizationResponse
        if (!organization) return;

        form.reset({
            // id: organization.id,
            name: organization.name??'',
            description: organization.description??"Personal work",
        });
    }, [organizationResponse, form]);

    async function onSubmit(
        values: OrganizationForm
    ) {
        if (isEdit) {
            await updateOrganization({
                id: organizationResponse.id!,
                body: values,
            });
        } else {
            let data = {
                ...values,
            }
            // await createOrganization({
            //     ...data,
            //     createdBy:user?.id!
            // });
        }
        onSuccess?.();
    }

    return (
        <>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">


                <div className="grid gap-5 md:grid-cols-2">


              
           
                </div>

               
     
                    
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

                <div className="flex justify-end gap-3">
                    <Button
                        type="submit"
                        disabled={
                            // creating 
                            // || 
                            updating
                        }
                    >
                        {isEdit ? "Update Organization" : "Create Organization"}
                    </Button>
                </div>


            </form>

        </>
    )
}