import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function EmployeeSearch({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative max-w-sm">
      <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

      <Input
        className="pl-9 bg-background"
        placeholder="Search employees..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}