import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export type DynamicTooltipProps = {
  content: React.ReactNode;
  title?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  openDelay?: number;
  closeDelay?: number;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
};

export function DynamicTooltip({
  children,
  content,
  title,
  side = "top",
  align = "center",
  openDelay = 150,
  closeDelay = 100,
  disabled = false,
  ariaLabel,
  className,
}: DynamicTooltipProps) {
  if (disabled) return <>{children}</>;
  return (
    <TooltipProvider delayDuration={openDelay}>
      <Tooltip>
        <TooltipTrigger asChild aria-label={ariaLabel}>
          {children}
        </TooltipTrigger>
        <TooltipContent
          side={side}
          align={align}
          className={cn("max-w-xs text-sm leading-relaxed", className)}
        >
          {title ? <div className="font-medium mb-1">{title}</div> : null}
          <div className="text-muted-foreground">{content}</div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}