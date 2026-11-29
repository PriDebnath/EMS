

import { CalendarIcon, X } from "lucide-react";
import { format, parseISO } from "date-fns";
import type { DateRange } from "react-day-picker";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useState } from "react";



interface Props {
  label: string;
  from?: string;
  to?: string;
  onChange: (range: {
    from?: string;
    to?: string;
  }) => void;
}

export default function DateRange({
  label,
  from,
  to,
  onChange,
}: Props) {
  const selected: DateRange = {
    from: from ? parseISO(from) : undefined,
    to: to ? parseISO(to) : undefined,
  };

  const hasValue = !!(from || to);
let [open, setOpen] =useState(false)
  return (
<Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger render={
            //   <ButtonGroup>
        <Button
          variant="outline"
          className="justify-start gap-2"
          onClick={()=>{
            setOpen(true)
          }}
        >
          <CalendarIcon className="h-4 w-4" />

          {from && to
            ? `${format(parseISO(from), "dd/MM/yyyy")} - ${format(parseISO(to), "dd/MM/yyyy")}`
            : from
              ? `${format(parseISO(from), "dd/MM/yyyy")} - ...`
              : label}

        
        </Button>

    //                 {hasValue && (
    //    <Button
    //       variant="outline"
    //       className="justify-start gap-2"
    //       >
    //         <X
    //           className="ml-2 h-4 w-4 relative z-50"
    //           onClick={(e) => {
    //             console.log('close1');
                
    //             e.stopPropagation();
    //             console.log('close2');

    //             onChange({
    //               from: undefined,
    //               to: undefined,
    //             });
    //           }}
    //         />
    //     </Button>  
    //         )}

            //   </ButtonGroup>

      }>
      
      </PopoverTrigger>

      <PopoverContent
        className="w-auto p-0"
        align="start"
      >
        {/* <Calendar
          mode="range"
          selected={selected}
          onSelect={(range) => {
            onChange({
              from: range?.from
                ? format(range.from, "yyyy-MM-dd")
                : undefined,

              to: range?.to
                ? format(range.to, "yyyy-MM-dd")
                : undefined,
            });
          }}
          numberOfMonths={1}
        //   disabled={(date) =>
        //     date > new Date()
        //   }
        /> */}
         <Card className="mx-auto w-fit max-w-70" size="sm">
      <CardContent>
        <Calendar
          mode="range"
          selected={selected}
    onSelect={(range) => {
            onChange({
              from: range?.from
                ? format(range.from, "yyyy-MM-dd")
                : undefined,

              to: range?.to
                ? format(range.to, "yyyy-MM-dd")
                : undefined,
            });
          }}          
        //   month={currentMonth}
        //   onMonthChange={setCurrentMonth}
        //   fixedWeeks
          className="p-0 [--cell-size:--spacing(9.5)]"
        />
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 border-t">
        {[
            // { label: "In last 2 weeks", value: -14 },
            // { label: "In last week", value: -7 },
            // { label: "In last 3 days", value: -3 },
            // { label: "Yesterday", value: -1 },
          { label: "Today", value: 0 },
          { label: "Tomorrow", value: 1 },
          { label: "In 3 days", value: 3 },
          { label: "In a week", value: 7 },
          { label: "In 2 weeks", value: 14 },
        ].map((preset) => (
          <Button
            key={preset.value}
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => {
              const today =  new Date( )
              const newDate =  new Date( )
              newDate.setDate(new Date().getDate() + preset.value)
              let obj ;
              if (preset.value>0) {
                obj  = {
              from: today?.toLocaleDateString("en-CA")  ,
              to: newDate?.toLocaleDateString("en-CA")
            }
              } else {
                obj={
              to: today?.toLocaleDateString("en-CA")  ,
              from: newDate?.toLocaleDateString("en-CA")
            }
              }
                     onChange(obj);
                       setOpen(false);

            }}
          >
            {preset.label}
          </Button>
        ))}
           <Button
          variant="outline"
          className="w-full gap-2 hover:bg-red-200"
             onClick={(  ) => {
                // e.stopPropagation();
setOpen(false)

                onChange({
                  from: undefined,
                  to: undefined,
                });
              }}
          >
            <X
              className="ml-2 h-4 w-4 relative z-50"
           
            />
        </Button>  
      </CardFooter>
    </Card>
      </PopoverContent>
    </Popover>
  );
}