import { Moon, Sun, TextInitialIcon } from "lucide-react";
import { useEffect, useState } from "react";

type Types = "font-normal" | "font-playwrite-de-grund" | 'font-merienda' |'font-gabriela'| "font-jetbrains";

const getInitial = (): Types => {
  if (typeof document === "undefined") return "font-normal";

  const html = document.documentElement;
  if (html.classList.contains("font-normal")) return "font-normal";
  return "font-normal";
};


type Props = {
  collapsed?: boolean;
  modile?: boolean;
};

export function SidebarFontToggle({
  collapsed = false,
  modile = false,
}: Props) {
  const [font, setFont] = useState<Types>(getInitial);

  // useEffect(() => {
  //   const html = document.documentElement;

  //   if (html.classList.contains("font-normal")) {
  //     setTheme("light");
  //   } else {
  //     setTheme("dark");
  //   }
  // }, []);

  const toggleTheme = () => {
    const html = document.documentElement;

    const all: Types[] = [
      'font-gabriela','font-merienda',
      'font-normal',
      "font-jetbrains",
      // 'font-playwrite-de-grund'
    ];
    const next = all[(all.indexOf(font) + 1) % all.length];

    html.classList.remove(...all );
    html.classList.add(next);

   document.body.classList.remove(...all );
    document.body.classList.add(next);
    setFont(next);
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 transition hover:bg-neutral-800"
    >
        <TextInitialIcon className="h-5 w-5 shrink-0 text-white" />

      {( !collapsed &&! modile &&
        <span className="text-white capitalize">
          {font?.replaceAll('-',' ')}
        </span>
      )}
    </button>
  );
}