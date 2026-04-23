import React, { createContext, useContext, useState, useEffect } from "react";

export const DEPARTMENTS = ["CET Faculty", "ICT", "ADMIN", "HR"] as const;
export type Department = typeof DEPARTMENTS[number];

interface DepartmentContextValue {
  selectedDept: Department | null;
  setSelectedDept: (dept: Department) => void;
  clearDept: () => void;
}

const DepartmentContext = createContext<DepartmentContextValue | null>(null);

const STORAGE_KEY = "bsu_selected_department";

export function DepartmentProvider({ children }: { children: React.ReactNode }) {
  const [selectedDept, setSelectedDeptState] = useState<Department | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && DEPARTMENTS.includes(stored as Department)) {
      return stored as Department;
    }
    return null;
  });

  const setSelectedDept = (dept: Department) => {
    setSelectedDeptState(dept);
    localStorage.setItem(STORAGE_KEY, dept);
  };

  const clearDept = () => {
    setSelectedDeptState(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <DepartmentContext.Provider value={{ selectedDept, setSelectedDept, clearDept }}>
      {children}
    </DepartmentContext.Provider>
  );
}

export function useDepartment() {
  const ctx = useContext(DepartmentContext);
  if (!ctx) throw new Error("useDepartment must be used inside DepartmentProvider");
  return ctx;
}
