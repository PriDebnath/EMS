CREATE TABLE IF NOT EXISTS "employees" (
	"id" serial PRIMARY KEY NOT NULL,
	"employeeId" varchar(20) NOT NULL,
	"name" varchar(120) NOT NULL,
	"email" varchar(255) NOT NULL,
	"password" text NOT NULL,
	"phone" varchar(20),
	"department" varchar(100),
	"designation" varchar(100),
	"salary" numeric,
	"joiningDate" timestamp,
	"status" "employee_status" DEFAULT 'ACTIVE' NOT NULL,
	"role" "employee_role" DEFAULT 'EMPLOYEE' NOT NULL,
	"managerId" integer,
	"profileImage" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	"deletedAt" timestamp
);
