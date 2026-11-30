import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AppShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-white shadow",
        className,
      )}
    >
      {children}
    </div>
  );
}
