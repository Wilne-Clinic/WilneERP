"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Button, Spinner, AddNewButton, CoreBackButton, IAddNewButtonProps, IBackButtonProps } from "@wilne/ui";

import { toCommon } from "@/lib/i18n/toCommon";

interface INewButtonRequest {
  href: string;
  label?: string;
}

interface IBackButtonRequest {
  href?: string;
  disabled?: boolean;
}

interface IPageEditBarProps {
  header: {
    title: string;
    subtitle: string;
    href?: string;
  };
  isChanging: boolean;
  isProcessing: boolean;
  NewButton?: React.ComponentType<IAddNewButtonProps>;
  NewButtonProps: INewButtonRequest;
  BackButton?: React.ComponentType<IBackButtonProps>;
  BackButtonProps?: IBackButtonRequest;
  onSave: () => void;
  onDiscard: () => void;
  children?: ReactNode;
}

export const PageEditBar = ({
  header,
  isChanging,
  isProcessing,
  NewButton,
  NewButtonProps,
  BackButton,
  BackButtonProps,
  onSave,
  onDiscard,
  children,
}: IPageEditBarProps) => {
  const c = toCommon();
  const router = useRouter();
  const NewButtonComponent = NewButton ?? AddNewButton;
  const BackButtonComponent = BackButton ?? CoreBackButton;

  const handleTitleClick = () => {
    if (header.href) router.push(header.href);
  };

  const handleBackClick = () => {
    if (BackButtonProps?.href) {
      router.push(BackButtonProps.href);
    } else {
      router.back();
    }
  };

  return (
    <div className="flex w-full flex-col border-b border-border bg-background shrink-0 py-1.5 gap-1.5">
      <div className="grid w-full grid-cols-6 items-center gap-2 px-2">
        <div className="col-span-3 flex items-center gap-1.5 min-w-0">
          <BackButtonComponent
            onClick={handleBackClick}
            disabled={isProcessing || isChanging || BackButtonProps?.disabled}
          />
          <NewButtonComponent
            label={NewButtonProps.label ?? c.actions.new()}
            onClick={() => router.push(NewButtonProps.href)}
            disabled={isProcessing || isChanging}
          />
          <div className="flex flex-col gap-0">
            <h1
              className="text-sm font-semibold text-foreground truncate cursor-pointer select-none"
              onClick={handleTitleClick}
            >
              {header.title}
            </h1>
            <span className="text-xs text-muted-foreground leading-tight select-none">
              {header.subtitle}
            </span>
          </div>
        </div>

        <div className="col-span-3 flex items-center justify-end gap-1.5 min-w-0">
          {children}
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="lg"
              disabled={isProcessing || !isChanging}
              className="shrink-0 min-w-15 px-2"
              onClick={onDiscard}
            >
              {c.actions.discard()}
            </Button>

            <Button
              variant="default"
              size="lg"
              disabled={isProcessing || !isChanging}
              className="shrink-0 min-w-15 px-2"
              onClick={onSave}
            >
              {isProcessing ? (
                <>
                  <Spinner data-icon="inline-start" />
                  {c.actions.processing()}
                </>
              ) : c.actions.save()}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
