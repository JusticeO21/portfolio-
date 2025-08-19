"use client";
import React, { useState, createContext, useContext, useRef } from "react";
import { cn } from "@/lib";

interface TabContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
  persistStates: boolean;
  mountedTabs: Set<string>;
  addMountedTab: (value: string) => void;
}

const TabContext = createContext<TabContextType | undefined>(undefined);

const useTabContext = () => {
  const context = useContext(TabContext);
  if (!context) {
    throw new Error("Tab components must be used within a TabProvider");
  }
  return context;
};

// Main Tabs container
interface TabsProps {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
  persistStates?: boolean; // Control whether to persist states
}

export const Tabs: React.FC<TabsProps> = ({
  defaultValue,
  value: controlledValue,
  onValueChange,
  children,
  className,
  persistStates = true, // Default to persisting states
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [mountedTabs, setMountedTabs] = useState(new Set([defaultValue]));
  const isControlled = controlledValue !== undefined;
  const activeTab = isControlled ? controlledValue : internalValue;

  const setActiveTab = (newValue: string) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
  };

  const addMountedTab = (value: string) => {
    setMountedTabs((prev) => new Set([...prev, value]));
  };

  return (
    <TabContext.Provider
      value={{
        activeTab,
        setActiveTab,
        persistStates,
        mountedTabs,
        addMountedTab,
      }}
    >
      <div className={cn("w-full", className)}>{children}</div>
    </TabContext.Provider>
  );
};

// Tab list container
interface TabsListProps {
  children: React.ReactNode;
  className?: string;
}

export const TabsList: React.FC<TabsListProps> = ({ children, className }) => {
  return (
    <div
      role="tablist"
      className={cn(
        "flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
        className
      )}
    >
      {children}
    </div>
  );
};

// Individual tab trigger
interface TabsTriggerProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export const TabsTrigger: React.FC<TabsTriggerProps> = ({
  value,
  children,
  className,
  disabled = false,
}) => {
  const { activeTab, setActiveTab } = useTabContext();
  const isActive = activeTab === value;

  const handleClick = () => {
    if (!disabled) {
      setActiveTab(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`tabpanel-${value}`}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        isActive
          ? "bg-secondary text-foreground shadow-sm"
          : "hover:bg-muted/50 hover:text-foreground",
        className
      )}
    >
      {children}
    </button>
  );
};

// Tab content panel with advanced state management
interface TabsContentProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  forceMount?: boolean;
  keepMounted?: boolean | "once-visited"; // Enhanced options
  unmountOnHide?: boolean; // Override global persistStates
}

export const TabsContent: React.FC<TabsContentProps> = ({
  value,
  children,
  className,
  forceMount = false,
  keepMounted = "once-visited",
  unmountOnHide = false,
}) => {
  const { activeTab, persistStates, mountedTabs, addMountedTab } =
    useTabContext();
  const isActive = activeTab === value;
  const mountedRef = useRef(false);

  // Add to mounted tabs when first rendered
  React.useEffect(() => {
    if (isActive && !mountedRef.current) {
      addMountedTab(value);
      mountedRef.current = true;
    }
  }, [isActive, value, addMountedTab]);

  // Determine mounting logic
  const shouldMount = React.useMemo(() => {
    if (forceMount) return true;
    if (isActive) return true;
    if (unmountOnHide) return false;

    if (!persistStates) return false;

    if (keepMounted === true) return mountedTabs.has(value);
    if (keepMounted === "once-visited") return mountedTabs.has(value);
    if (keepMounted === false) return false;

    return false;
  }, [
    forceMount,
    isActive,
    unmountOnHide,
    persistStates,
    keepMounted,
    mountedTabs,
    value,
  ]);

  if (!shouldMount) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={`tabpanel-${value}`}
      aria-labelledby={`tab-${value}`}
      tabIndex={0}
      className={cn(
        "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
      style={{
        display: isActive ? "" : "none",
      }}
      aria-hidden={!isActive}
    >
      {children}
    </div>
  );
};

// Hook to check if tab has been visited (useful for conditional rendering)
export const useTabVisited = (tabValue: string) => {
  const { mountedTabs } = useTabContext();
  return mountedTabs.has(tabValue);
};

// Hook to get active tab info
export const useActiveTab = () => {
  const { activeTab } = useTabContext();
  return activeTab;
};
