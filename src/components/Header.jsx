import { Film } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center gap-3 bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-5 py-4 text-white">
      <Film className="h-6 w-6" />
      <h1 className="text-xl font-semibold tracking-tight">Movie Survey</h1>
    </header>
  );
}
