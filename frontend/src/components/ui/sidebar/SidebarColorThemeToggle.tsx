import { Moon, PaletteIcon, Sun, TextInitialIcon } from "lucide-react";
import { useEffect, useState } from "react";

const types = [
 "theme-paper",
  "theme-blue" ,
 "theme-rose",
 "theme-neutral",
 "theme-green",
 "theme-default",
 "theme-orange",
 "theme-red",
 "theme-violet",
 "theme-yellow",
] as const

type Types = typeof types[number]

const getInitial = (): Types => {
  if (typeof document === "undefined") return types[0];

  const html = document.documentElement;
  if (html.classList.contains(types[0])) return types[0];
  return types[0];
};


type Props = {
  collapsed?: boolean;
  modile?: boolean;
};

export function SidebarColorThemeToggle({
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
    const next = types[(types.indexOf(font) + 1) % types.length];

    html.classList.remove(...types );
    html.classList.add(next);

   document.body.classList.remove(...types );
    document.body.classList.add(next);
    setFont(next);
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 transition hover:bg-neutral-800"
    >
        <PaletteIcon className="h-5 w-5 shrink-0 text-white" />

      {( !collapsed &&! modile &&
        <span className="text-white capitalize">
          {font?.replaceAll('-',' ')}
        </span>
      )}
    </button>
  );
}