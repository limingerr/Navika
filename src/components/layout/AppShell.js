"use client";
import { MainNav } from "./MainNav";

export function AppShell({ children, className = "" }) {
  return (
    <div className={`app-shell ${className}`}>
      <div className="app-content">{children}</div>
      <MainNav />
    </div>
  );
}
