CREATE TYPE "public"."leaveStatusTypeEnum" AS ENUM('Pending', 'Rejected', 'Revised', 'Approved');--> statement-breakpoint
CREATE TYPE "public"."leaveTypeEnum" AS ENUM('Earned Leave', 'Casual leave', 'Sick leave', 'Maternity leave', 'Paternity leaves', 'Marriage leave', 'Sabbatical Leave', 'Bereavement leave', 'Half-day leave', 'Loss of Pay Leave', 'Public holidays');--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "leaveStatus" (
	"id" serial PRIMARY KEY NOT NULL,
	"leaveId" integer,
	"type" "leaveStatusTypeEnum" NOT NULL,
	"createdBy" integer,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "leave" (
	"id" serial PRIMARY KEY NOT NULL,
	"reason" text,
	"type" "leaveTypeEnum" NOT NULL,
	"startTime" timestamp with time zone NOT NULL,
	"endTime" timestamp with time zone NOT NULL,
	"createdBy" integer
);
--> statement-breakpoint
ALTER TABLE "leaveStatus" ADD CONSTRAINT "leaveStatus_leaveId_leave_id_fk" FOREIGN KEY ("leaveId") REFERENCES "public"."leave"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leaveStatus" ADD CONSTRAINT "leaveStatus_createdBy_user_id_fk" FOREIGN KEY ("createdBy") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leave" ADD CONSTRAINT "leave_createdBy_user_id_fk" FOREIGN KEY ("createdBy") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;