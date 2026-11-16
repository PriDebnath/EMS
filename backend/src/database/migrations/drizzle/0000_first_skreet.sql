DO $$ BEGIN
    CREATE TYPE "public"."employee_role"
    AS ENUM ('SUPER_ADMIN', 'HR_MANAGER', 'EMPLOYEE');
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
    CREATE TYPE "public"."employee_status"
    AS ENUM ('ACTIVE',  'INACTIVE');
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE  IF NOT EXISTS  "employees" (
	"id" serial PRIMARY KEY NOT NULL,
	"employeeId" varchar(20) NOT NULL,
	"name" varchar(120) NOT NULL,
	"email" varchar(255) NOT NULL,
	"password" text NOT NULL,
	"phone" varchar(20),
	"department" varchar(100),
	"designation" varchar(100),
	"salary" integer,
	"joiningDate" timestamp,
	"status" "employee_status" DEFAULT 'ACTIVE' NOT NULL,
	"role" "employee_role" DEFAULT 'EMPLOYEE' NOT NULL,
	"managerId" integer,
	"profileImage" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	"deletedAt" timestamp
);
--> statement-breakpoint
ALTER TABLE "employees" ADD CONSTRAINT "employees_managerId_employees_id_fk" FOREIGN KEY ("managerId") REFERENCES "public"."employees"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "employees_employee_id_unique" ON "employees" USING btree ("employeeId");--> statement-breakpoint
CREATE UNIQUE INDEX "employees_email_unique" ON "employees" USING btree ("email");--> statement-breakpoint
CREATE INDEX "employees_manager_idx" ON "employees" USING btree ("managerId");