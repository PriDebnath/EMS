import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
 import { leaveFormSchema, type LeaveForm, } from "../schema";
import { useCreateLeave } from "../hook/use-create-leave.hook";
import { useUpdateLeave } from "../hook/use-update-leave.hook";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { useAuthStore } from "@/store/auth.store";
import { parseJwt } from "@/lib/utils";
import { leaveType, type Leave, type LeaveResponse } from "../hook/use-get-all-leave.hook";
import type { User } from "@/types";
import DateRange from "./date-range";

let images = [
    "https://plus.unsplash.com/premium_photo-1769839239459-25501472f308?q=80&w=772&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
'https://plus.unsplash.com/premium_photo-1731499365452-6b8dc111229a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
'https://unsplash.com/photos/a-woman-with-long-dark-hair-wearing-a-t-shirt-with-a-dog-on-it-FPe_y_3xSP0'
]

type Props = {
    leave?: LeaveResponse | null;
    user: User;
    // managers: Leave[]
    onSuccess?: () => void;
};

export function LeaveForm({
    leave: leaveResponse,
    user,
    // managers,
    onSuccess,
}: Props) {
    const isEdit = !!leaveResponse;
    const { token } = useAuthStore();
  const creator: User = parseJwt(token);

    const { createLeave, isPending: creating } =    useCreateLeave();
const { updateLeave, isPending: updating } =        useUpdateLeave();

    const form = useForm<LeaveForm>({
        resolver: zodResolver(leaveFormSchema),
        defaultValues: {
         type : 'Casual leave',
         reason:"Personal work",
           startTime: undefined,
  endTime: undefined,
        },
    });

    useEffect(() => {
        let leave= leaveResponse?.leave
        if (!leave) return;

        form.reset({
            // id: leave.id,
            type: leave.type??'',
            reason: leave.reason??"Personal work",
            startTime: leave.startTime,
            endTime: leave.endTime,
        });
    }, [leaveResponse, form]);

    async function onSubmit(
        values: LeaveForm
    ) {
        if (isEdit) {
            await updateLeave({
                id: leaveResponse.leave.id!,
                body: values,
            });
        } else {
            let data = {
                ...values,
            }
            await createLeave({
                ...data,
                createdBy:user?.id!
            });
        }
        onSuccess?.();
    }

    return (
        <>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">


                <div className="grid gap-5 md:grid-cols-2">


              
                    <Controller
                        name="type"
                        control={form.control}
                //         disabled={
                //    creator.role == 'EMPLOYEE'
                //           //   user.role =='SUPER_ADMIN' 
                //           //  || user.role ==  'ORGANIZATION_ADMIN'
                //            || creator.role == 'HR_MANAGER'
                //         }
                        render={({ field, fieldState }) => (
                            <Field

                                className="md:col-span-2"
                                data-invalid={fieldState.invalid}
                            >
                                <FieldLabel>Type</FieldLabel>

                                <Select
                //                     disabled={
                //    creator.role == 'EMPLOYEE'
                //           //   user.role =='SUPER_ADMIN' 
                //           //  || user.role ==  'ORGANIZATION_ADMIN'
                //            || creator.role == 'HR_MANAGER'
                //         }
                                    value={field.value?.toString() ?? ""}
                                    onValueChange={(value) =>
                                        field.onChange(value)
                                    }
                                >
                                    <SelectTrigger aria-invalid={fieldState.invalid}>
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {
                                            leaveType?.map((pri) => {
                                                // let {  } = pri
                                                return (
                                                    <SelectItem 
                                                    key={pri}
                                                     value={pri}
                                                     >
                                                        {pri}
                                                    </SelectItem>
                                                )
                                            })
                                        }
                                    </SelectContent>
                                </Select>

                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                </div>

               
         <Controller
  name="startTime"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel>Leave Date Range</FieldLabel>

      <DateRange
        label="Select leave dates"
        from={field.value}
        to={form.watch("endTime")}
        onChange={({ from, to }) => {
          field.onChange(from);
          form.setValue("endTime",  to, {
            shouldValidate: true,
            shouldDirty: true,
          });
        }}
      />

      {fieldState.invalid && (
        <FieldError errors={[fieldState.error]} />
      )}
    </Field>
  )}
/>
                    
                    <Controller
                        name="reason"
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
                            creating 
                            || updating
                        }
                    >
                        {isEdit ? "Update Leave" : "Create Leave"}
                    </Button>
                </div>


            </form>

        </>
    )
}