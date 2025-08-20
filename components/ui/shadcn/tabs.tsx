"use client";
import React, { useState, createContext, useContext, useRef } from "react";
import { cn } from "@/lib";
import { motion, Variants } from "framer-motion";
import dynamic from "next/dynamic";

const AnimatePresence = dynamic(() =>
  import("framer-motion").then((mod) => mod.AnimatePresence)
);
const LayoutGroup = dynamic(() =>
  import("framer-motion").then((mod) => mod.LayoutGroup)
);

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

interface TabsProps {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
  persistStates?: boolean;
}

export const Tabs: React.FC<TabsProps> = ({
  defaultValue,
  value: controlledValue,
  onValueChange,
  children,
  className,
  persistStates = true,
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
      <LayoutGroup>
        <div className={cn("w-full", className)}>{children}</div>
      </LayoutGroup>
    </TabContext.Provider>
  );
};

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

const triggerVariants: Variants = {
  inactive: {
    scale: 1,
    y: 0,
  },
  active: {
    scale: 1.02,
    y: -1,
    transition: {
      duration: 0.2,
      ease: [0.4, 0.0, 0.2, 1],
    },
  },
  hover: {
    scale: 1.05,
    y: -2,
    transition: {
      duration: 0.15,
      ease: [0.4, 0.0, 0.2, 1],
    },
  },
  tap: {
    scale: 0.98,
    y: 0,
    transition: {
      duration: 0.1,
    },
  },
};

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
    <motion.button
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
      variants={triggerVariants}
      initial="inactive"
      animate={isActive ? "active" : "inactive"}
      whileHover={!disabled ? "hover" : undefined}
      whileTap={!disabled ? "tap" : undefined}
      layout
    >
      {children}
    </motion.button>
  );
};

interface TabsContentProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  forceMount?: boolean;
  keepMounted?: boolean | "once-visited";
  unmountOnHide?: boolean;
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

  React.useEffect(() => {
    if (isActive && !mountedRef.current) {
      addMountedTab(value);
      mountedRef.current = true;
    }
  }, [isActive, value, addMountedTab]);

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
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          role="tabpanel"
          id={`tabpanel-${value}`}
          aria-labelledby={`tab-${value}`}
          tabIndex={0}
          className={cn(
            "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            className
          )}
          aria-hidden={!isActive}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, when: "beforeChildren" }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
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
