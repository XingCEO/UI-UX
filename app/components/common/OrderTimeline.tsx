import { CheckCircle, Clock, Circle } from "lucide-react";

export interface TimelineStep {
  label: string;
  status: "completed" | "current" | "pending";
  timestamp?: string;
}

interface OrderTimelineProps {
  steps: TimelineStep[];
}

export function OrderTimeline({ steps }: OrderTimelineProps) {
  return (
    <div className="py-2">
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        const Icon =
          step.status === "completed"
            ? CheckCircle
            : step.status === "current"
            ? Clock
            : Circle;
        const iconColor =
          step.status === "completed"
            ? "text-green-500"
            : step.status === "current"
            ? "text-blue-500"
            : "text-muted-foreground/40";
        const lineColor =
          step.status === "completed" ? "bg-green-500" : "bg-border";

        return (
          <div key={i} className="flex gap-3">
            <div className="flex flex-col items-center">
              <Icon className={`w-5 h-5 shrink-0 ${iconColor}`} />
              {!isLast && (
                <div className={`w-0.5 flex-1 min-h-[24px] ${lineColor}`} />
              )}
            </div>
            <div className={`pb-4 ${isLast ? "pb-0" : ""}`}>
              <p
                className={`text-sm ${
                  step.status === "pending"
                    ? "text-muted-foreground"
                    : "text-foreground"
                }`}
              >
                {step.label}
              </p>
              {step.timestamp && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  {step.timestamp}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
