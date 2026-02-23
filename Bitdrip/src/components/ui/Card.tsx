import { cn } from "@/utils";
import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ hover = false, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "p-5 rounded-2xl bg-white/5 border border-white/10",
        hover && "hover:border-white/20 transition-colors",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardLabel({ children }: { children: React.ReactNode }) {
  return <div className="text-sm text-gray-400 mb-1">{children}</div>;
}

export function CardValue({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("text-2xl font-bold", className)}>{children}</div>
  );
}
