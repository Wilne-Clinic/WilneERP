"use client";

import { Button } from "@/components/ui/button";

export interface SuccessModalField {
  label: string;
  value: string;
  mono?: boolean;
}

export interface SuccessModalAction {
  label: string;
  variant?: "default" | "ghost" | "outline" | "destructive";
  onClick: () => void;
}

export interface SuccessModalProps {
  title: string;
  description: string;
  fields?: SuccessModalField[];
  actions: SuccessModalAction[];
}

export function SuccessModal({
  title,
  description,
  fields,
  actions,
}: SuccessModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm"
    >
      <div className="bg-card text-card-foreground rounded-xl border border-border shadow-lg w-full max-w-md mx-4 p-8 flex flex-col gap-6">

        {/* Header */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 mb-1">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="10" fill="currentColor" className="text-primary/20" />
                <path
                  d="M6 10.5l2.5 2.5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                />
              </svg>
            </span>
            <h2
              id="success-modal-title"
              className="font-heading text-lg font-semibold text-foreground"
            >
              {title}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>

        {/* Detail fields */}
        {fields && fields.length > 0 && (
          <dl className="flex flex-col gap-3 rounded-lg bg-muted/60 border border-border px-5 py-4 text-sm">
            {fields.map((field, index) => (
              <div
                key={field.label}
                className={`flex items-center justify-between gap-4 ${
                  index > 0 ? "pt-2 border-t border-border" : ""
                }`}
              >
                <dt className="text-muted-foreground shrink-0">{field.label}</dt>
                <dd
                  className={`text-right break-all ${
                    field.mono
                      ? "font-mono text-xs text-foreground/80"
                      : "font-medium text-foreground"
                  }`}
                >
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-2">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant={action.variant ?? "default"}
              size="lg"
              className="w-full"
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          ))}
        </div>

      </div>
    </div>
  );
}
