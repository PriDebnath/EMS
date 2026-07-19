import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark" ;

type Props = {
  collapsed?: boolean;
};

export function SidebarThemeToggle({
  collapsed = false,
}: Props) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const html = document.documentElement;

    if (html.classList.contains("light")) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;

    const themes: Theme[] = ["dark", "light",];
    const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];

    html.classList.remove("dark", "light", );
    html.classList.add(nextTheme);

    setTheme(nextTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 transition hover:bg-neutral-800"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5 shrink-0 text-white" />
      ) : (
        <Moon className="h-5 w-5 shrink-0 text-white" />
      )}

      {( !collapsed &&
        <span className="text-white">
          {theme === "dark"  ? "Light Mode"      : "Dark Mode"}
        </span>
      )}
    </button>
  );
}