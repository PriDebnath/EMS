
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { z } from "zod"
import { cn } from "@/lib/utils"
import { memo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useForm, Controller, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Eye, EyeOff, Loader, Loader2 } from "lucide-react"
import { useAuthSignUp } from "@/feature/auth/hook/use-sign-up.auth.hook"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { roles, type Employee } from "@/types"

const formSchema = z.object({
  employeeId: z.string().min(3, "Minimum 3 characters"),
  organizationId: z.number() .optional(),
  name: z.string().min(3, "Minimum 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(4, "Minimum 4 characters"),
  role: z.enum(roles),
})

function SignUp() {
  const [showPassword, setShowPassword] = useState(false)
  const { signUp, isPending } = useAuthSignUp()
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      employeeId: "EMP-",
      organizationId: 1,
      name: "",
      email: "",
      password: "",
      role: "SUPER_ADMIN" as const,
    },
  })

  const selectedRole = useWatch({
  control: form.control,
  name: "role",
})

  function onSubmit(values: z.infer<typeof formSchema>) {
    signUp(values)
  }

  return (
    <div
      className={
        cn(
          "p-6  bg-background overflow-hidden rounded-b-2xl border",
          (
            (form?.formState?.isDirty || form?.formState?.isSubmitted)
            && !form.formState.isValid
          ) ? "border-red-500  " : "border-gray-200"
        )}>
      <h2 className="text-xl font-semibold mb-4">Sign Up</h2>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Role</FieldLabel>

              <Select
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger id={field.name}>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>

                <SelectContent>
                  {
                    roles?.map((role) => {
                      return (
                        <SelectItem key={role} value={role}>{role}</SelectItem>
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
        {
  (
    selectedRole==  'HR_MANAGER'
    || selectedRole==   'EMPLOYEE'
  ) &&(
     <Controller
          name="organizationId"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field 
            // data-invalid={fieldState.invalid}
            >
              <FieldLabel htmlFor={field.name} className="capitalize">
                {field.name}
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                // aria-invalid={fieldState.invalid}
                placeholder={`Enter ${field.name} here...`}
                // autoComplete="on"
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
  )
}
{
  (
    selectedRole == 'EMPLOYEE'
    || selectedRole==  'HR_MANAGER'
  ) &&(
     <Controller
          name="employeeId"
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
  )
}
      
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
              <div className="relative">
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder={`Enter ${field.name} here...`}
                  autoComplete="on"
                  type={showPassword ? "text" : "password"}
                  className="pr-10"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  title={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />


        <Button className="w-full" type="submit"
          disabled={isPending}
        >
          {isPending && (<Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />)}
          Sign Up
        </Button>

      </form>
    </div>
  )
}

export default memo(SignUp)