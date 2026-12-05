"use client";

import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface TabsProps {
  defaultValue: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
  orientation?: "horizontal" | "vertical";
}

export function Tabs({
  defaultValue,
  onValueChange,
  children,
  className,
  orientation = "horizontal",
}: TabsProps) {
  const [value, setValue] = useState(defaultValue);

  const handleChange = (newValue: string) => {
    setValue(newValue);
    onValueChange?.(newValue);
  };

  return (
    <TabsContext.Provider value={{ value, onValueChange: handleChange, orientation }}>
      <div className={cn("flex flex-col", orientation === "horizontal" && "w-full", className)}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
  orientation: "horizontal" | "vertical";
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs compounds must be used within Tabs");
  }
  return context;
}

interface TabsListProps {
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

export function TabsList({ children, className, "aria-label": ariaLabel }: TabsListProps) {
  const { orientation } = useTabsContext();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-1 bg-background-alt p-1 rounded-xl border border-border",
        orientation === "horizontal" ? "w-fit" : "flex-col w-full",
        className
      )}
    >
      {children}
    </div>
  );
}

interface TabsTriggerProps {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function TabsTrigger({
  value,
  children,
  disabled = false,
  className,
  leftIcon,
  rightIcon,
}: TabsTriggerProps) {
  const { value: currentValue, onValueChange, orientation } = useTabsContext();
  const isActive = currentValue === value;
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isActive && triggerRef.current) {
      triggerRef.current.focus();
    }
  }, [isActive]);

  return (
    <button
      ref={triggerRef}
      role="tab"
      aria-selected={isActive}
      aria-disabled={disabled}
      disabled={disabled}
      onClick={() => !disabled && onValueChange(value)}
      className={cn(
        "relative flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-label-md font-semibold transition-all duration-fast ease-spring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        isActive
          ? "bg-surface text-foreground shadow-xs"
          : "text-foreground-muted hover:text-foreground hover:bg-background",
        orientation === "vertical" && "w-full justify-start",
        className
      )}
    >
      {leftIcon && <span className="flex-shrink-0" aria-hidden="true">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="flex-shrink-0" aria-hidden="true">{rightIcon}</span>}
    </button>
  );
}

interface TabsContentProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  forceMount?: boolean;
}

export function TabsContent({
  value,
  children,
  className,
  forceMount = false,
}: TabsContentProps) {
  const { value: currentValue, orientation } = useTabsContext();
  const isActive = currentValue === value;

  if (!forceMount && !isActive) return null;

  return (
    <div
      role="tabpanel"
      aria-labelledby={`tabs-trigger-${value}`}
      hidden={!isActive}
      className={cn(
        "mt-4 animate-in fade-in-0 duration-normal ease-out",
        orientation === "vertical" && "mt-0 ml-4",
        className
      )}
    >
      {children}
    </div>
  );
}