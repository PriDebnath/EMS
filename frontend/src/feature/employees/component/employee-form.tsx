import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Employee } from "@/types";
import { employeeFormSchema, type EmployeeForm,} from "../schema";
import { useCreateEmployee } from "../hook/use-create-employee.hook";
import { useUpdateEmployee } from "../hook/use-update-employee.hook";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";


type Props = {
    employee?: Employee | null;
    onSuccess?: () => void;
};

export function EmployeeForm({
    employee,
    onSuccess,
}: Props) {
    const isEdit = !!employee;

    const { createEmployee, isPending: creating } =
        useCreateEmployee();

    const { updateEmployee, isPending: updating } =
        useUpdateEmployee();

    const form = useForm<EmployeeForm>({
        resolver: zodResolver(employeeFormSchema),

        defaultValues: {
            employeeId: "EMP-" + new Date().getTime(),
            name: "",
            email: "",
            phone: "9876543210",
            password: "password",
            department: "Engineering",
            designation: "SDE",
            salary: 30000,
            joiningDate: new Date(),
            status: "ACTIVE" as const,
            role: "EMPLOYEE" as const,
            managerId: null,
            profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
        },
    });

    useEffect(() => {
        if (!employee) return;

        form.reset({
            employeeId: employee.employeeId,
            name: employee.name,
            email: employee.email,
            phone: employee.phone ?? "",
            department: employee.department ?? "",
            designation: employee.designation ?? "",
            salary: employee.salary ?? 0,
            joiningDate: new Date(
                employee.joiningDate ?? 0
            ),
            status: employee.status,
            role: employee.role,
            managerId: employee.managerId,
            profileImage: employee.profileImage ?? '',
        });
    }, [employee, form]);

    async function onSubmit(
        values: EmployeeForm
    ) {
        if (isEdit) {
            await updateEmployee({
                id: employee.id,
                body: values,
            });
        } else {
            let data = {
                ...values,
            }
            await createEmployee(data);
        }
        onSuccess?.();
    }

    return (
        <>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">


                <div className="grid gap-5 md:grid-cols-2">

                    <Controller
                        name="email"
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
                        name="password"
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
                        name="employeeId"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>Employee ID</FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    placeholder="EMP-001"
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="name"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    placeholder="John Doe"
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="email"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    type="email"
                                    placeholder="john@company.com"
                                    aria-invalid={fieldState.invalid}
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
                                <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    placeholder="+91 9876543210"
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="department"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Department</FieldLabel>

                                <Select
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger aria-invalid={fieldState.invalid}>
                                        <SelectValue placeholder="Select department" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        <SelectItem value="Engineering">
                                            Engineering
                                        </SelectItem>
                                        <SelectItem value="HR">HR</SelectItem>
                                        <SelectItem value="Finance">
                                            Finance
                                        </SelectItem>
                                        <SelectItem value="Marketing">
                                            Marketing
                                        </SelectItem>
                                        <SelectItem value="Sales">
                                            Sales
                                        </SelectItem>
                                    </SelectContent>
                                </Select>

                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="designation"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Designation</FieldLabel>
                                <Input
                                    {...field}
                                    placeholder="Software Engineer"
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="salary"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Salary</FieldLabel>
                                <Input
                                    type="number"
                                    value={field.value}
                                    onChange={(e) =>
                                        field.onChange(Number(e.target.value))
                                    }
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="joiningDate"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Joining Date</FieldLabel>
                                <Input
                                    type="date"
                                    value={
                                        field.value
                                            ? new Date(field.value)
                                                .toISOString()
                                                .split("T")[0]
                                            : ""
                                    }
                                    onChange={(e) =>
                                        field.onChange(new Date(e.target.value))
                                    }
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="status"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Status</FieldLabel>

                                <Select
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger aria-invalid={fieldState.invalid}>
                                        <SelectValue />
                                    </SelectTrigger>

                                    <SelectContent>
                                        <SelectItem value="ACTIVE">
                                            Active
                                        </SelectItem>
                                        <SelectItem value="INACTIVE">
                                            Inactive
                                        </SelectItem>
                                    </SelectContent>
                                </Select>

                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="role"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Role</FieldLabel>

                                <Select
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger aria-invalid={fieldState.invalid}>
                                        <SelectValue />
                                    </SelectTrigger>

                                    <SelectContent>
                                        <SelectItem value="EMPLOYEE">
                                            Employee
                                        </SelectItem>
                                        <SelectItem value="HR_MANAGER">
                                            HR Manager
                                        </SelectItem>
                                        <SelectItem value="SUPER_ADMIN">
                                            Super Admin
                                        </SelectItem>
                                    </SelectContent>
                                </Select>

                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="managerId"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field
                                className="md:col-span-2"
                                data-invalid={fieldState.invalid}
                            >
                                <FieldLabel>Reporting Manager</FieldLabel>

                                <Select
                                    value={field.value?.toString() ?? ""}
                                    onValueChange={(value) =>
                                        field.onChange(Number(value))
                                    }
                                >
                                    <SelectTrigger aria-invalid={fieldState.invalid}>
                                        <SelectValue placeholder="Select manager" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {/* Managers */}
                                    </SelectContent>
                                </Select>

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
                                <FieldLabel>Profile Image</FieldLabel>
                                <Input
                                    {...field}

                                    placeholder="Software Engineer"
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                </div>

                <div className="flex justify-end gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => form.reset()}
                    >
                        Reset
                    </Button>

                    <Button
                        type="submit"
                        disabled={creating || updating}
                    >
                        {isEdit ? "Update Employee" : "Create Employee"}
                    </Button>
                </div>


            </form>

        </>
    )
}
{/* //     <Form {...form}>
//       <form
//         onSubmit={form.handleSubmit(onSubmit)}
//         className="space-y-6"
//       >
//         <div className="grid gap-5 md:grid-cols-2">
//                       <FormField
//             control={form.control}
//             name="employeeId"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>
//                   Employee ID
//                 </FormLabel>

//                 <FormControl>
//                   <Input
//                     placeholder="EMP-001"
//                     {...field}
//                   />
//                 </FormControl>

//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//                     <FormField
//             control={form.control}
//             name="employeeId"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>
//                   Employee ID
//                 </FormLabel>

//                 <FormControl>
//                   <Input
//                     placeholder="EMP-001"
//                     {...field}
//                   />
//                 </FormControl>

//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//                     <FormField
//             control={form.control}
//             name="name"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>
//                   Name
//                 </FormLabel>

//                 <FormControl>
//                   <Input
//                     placeholder="John Doe"
//                     {...field}
//                   />
//                 </FormControl>

//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//                     <FormField
//             control={form.control}
//             name="email"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>
//                   Email
//                 </FormLabel>

//                 <FormControl>
//                   <Input
//                     type="email"
//                     placeholder="john@company.com"
//                     {...field}
//                   />
//                 </FormControl>

//                 <FormMessage />
//               </FormItem>
//             )}
//           />


//                     <FormField
//             control={form.control}
//             name="phone"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>
//                   Phone
//                 </FormLabel>

//                 <FormControl>
//                   <Input
//                     placeholder="+91 9876543210"
//                     {...field}
//                   />
//                 </FormControl>

//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           <FormField
//   control={form.control}
//   name="department"
//   render={({ field }) => (
//     <FormItem>
//       <FormLabel>Department</FormLabel>

//       <Select
//         value={field.value}
//         onValueChange={field.onChange}
//       >
//         <FormControl>
//           <SelectTrigger>
//             <SelectValue placeholder="Select department" />
//           </SelectTrigger>
//         </FormControl>

//         <SelectContent>
//           <SelectItem value="Engineering">
//             Engineering
//           </SelectItem>

//           <SelectItem value="HR">
//             HR
//           </SelectItem>

//           <SelectItem value="Finance">
//             Finance
//           </SelectItem>

//           <SelectItem value="Marketing">
//             Marketing
//           </SelectItem>

//           <SelectItem value="Sales">
//             Sales
//           </SelectItem>
//         </SelectContent>
//       </Select>

//       <FormMessage />
//     </FormItem>
//   )}
// />


// <FormField
//   control={form.control}
//   name="designation"
//   render={({ field }) => (
//     <FormItem>
//       <FormLabel>Designation</FormLabel>

//       <FormControl>
//         <Input
//           placeholder="Software Engineer"
//           {...field}
//         />
//       </FormControl>

//       <FormMessage />
//     </FormItem>
//   )}
// />


// <FormField
//   control={form.control}
//   name="salary"
//   render={({ field }) => (
//     <FormItem>
//       <FormLabel>Salary</FormLabel>

//       <FormControl>
//         <Input
//           type="number"
//           value={field.value}
//           onChange={(e) =>
//             field.onChange(Number(e.target.value))
//           }
//         />
//       </FormControl>

//       <FormMessage />
//     </FormItem>
//   )}
// />


// <FormField
//   control={form.control}
//   name="joiningDate"
//   render={({ field }) => (
//     <FormItem>
//       <FormLabel>Joining Date</FormLabel>

//       <FormControl>
//         <Input
//           type="date"
//           value={
//             field.value
//               ? new Date(field.value)
//                   .toISOString()
//                   .split("T")[0]
//               : ""
//           }
//           onChange={(e) =>
//             field.onChange(
//               new Date(e.target.value)
//             )
//           }
//         />
//       </FormControl>

//       <FormMessage />
//     </FormItem>
//   )}
// />


// <FormField
//   control={form.control}
//   name="status"
//   render={({ field }) => (
//     <FormItem>
//       <FormLabel>Status</FormLabel>

//       <Select
//         value={field.value}
//         onValueChange={field.onChange}
//       >
//         <FormControl>
//           <SelectTrigger>
//             <SelectValue />
//           </SelectTrigger>
//         </FormControl>

//         <SelectContent>
//           <SelectItem value="ACTIVE">
//             Active
//           </SelectItem>

//           <SelectItem value="INACTIVE">
//             Inactive
//           </SelectItem>
//         </SelectContent>
//       </Select>

//       <FormMessage />
//     </FormItem>
//   )}
// />

// <FormField
//   control={form.control}
//   name="role"
//   render={({ field }) => (
//     <FormItem>
//       <FormLabel>Role</FormLabel>

//       <Select
//         value={field.value}
//         onValueChange={field.onChange}
//       >
//         <FormControl>
//           <SelectTrigger>
//             <SelectValue />
//           </SelectTrigger>
//         </FormControl>

//         <SelectContent>
//           <SelectItem value="EMPLOYEE">
//             Employee
//           </SelectItem>

//           <SelectItem value="HR_MANAGER">
//             HR Manager
//           </SelectItem>

//           <SelectItem value="SUPER_ADMIN">
//             Super Admin
//           </SelectItem>
//         </SelectContent>
//       </Select>

//       <FormMessage />
//     </FormItem>
//   )}
// />


// <FormField
//   control={form.control}
//   name="managerId"
//   render={({ field }) => (
//     <FormItem className="md:col-span-2">
//       <FormLabel>Reporting Manager</FormLabel>

//       <Select
//         value={field.value?.toString()}
//         onValueChange={(value) =>
//           field.onChange(Number(value))
//         }
//       >
//         <FormControl>
//           <SelectTrigger>
//             <SelectValue placeholder="Select manager" />
//           </SelectTrigger>
//         </FormControl>

//         <SelectContent>
//         </SelectContent>
//       </Select>

//       <FormMessage />
//     </FormItem>
//   )}
// />


// <FormField
//   control={form.control}
//   name="profileImage"
//   render={() => (
//     <FormItem className="md:col-span-2">
//       <FormLabel>Profile Image</FormLabel>

//       <Input type="file" />

//       <p className="text-sm text-muted-foreground">
//         Image upload will be implemented later.
//       </p>
//     </FormItem>
//   )}
// />

// </div>


// <div className="flex justify-end gap-3">
//   <Button
//     type="button"
//     variant="outline"
//     onClick={() => form.reset()}
//   >
//     Reset
//   </Button>

//   <Button
//     type="submit"
//     disabled={creating || updating}
//   >
//     {isEdit
//       ? "Update Employee"
//       : "Create Employee"}
//   </Button>
// </div>


//       </form>
//     </Form> */}
//   );
// }