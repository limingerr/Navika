"use client";
import { usePathname } from "next/navigation";
import { MainNav } from "./MainNav";

export function AppShell({ children, className = "" }) {
  const pathname = usePathname();
  return (
    <div className={`app-shell ${className}`}>
      <div key={pathname} className="app-content navika-page-enter">
        {children}
      </div>
      <MainNav />
    </div>
  );
}
