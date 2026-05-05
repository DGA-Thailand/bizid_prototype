import React, { createContext, useContext, useState } from "react";
import { User, Company, Application, mockUser, mockCompanies, mockApplications } from "./mockData";

export type Role = "R1" | "R2" | "R3" | null;
export type { Company };

interface AppState {
  user: User | null;
  currentRole: Role;
  selectedCompany: Company | null;
  myCompanies: { company: Company; role: Role }[];
  applications: Application[];
  login: () => void;
  logout: () => void;
  setRole: (role: Role) => void;
  selectCompany: (company: Company) => void;
  addCompany: (company: Company, role: Role) => void;
  addApplication: (app: Application) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(mockUser);
  const [currentRole, setCurrentRole] = useState<Role>("R2");
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [myCompanies, setMyCompanies] = useState<{ company: Company; role: Role }[]>([
    { company: mockCompanies["0105560000000"], role: "R2" },
    { company: mockCompanies["0105562222222"], role: "R3" }
  ]);
  const [applications, setApplications] = useState<Application[]>(mockApplications);

  const login = () => setUser(mockUser);
  const logout = () => {
    setUser(null);
    setCurrentRole(null);
    setSelectedCompany(null);
  };

  const setRole = (role: Role) => setCurrentRole(role);
  const selectCompany = (company: Company) => setSelectedCompany(company);
  const addCompany = (company: Company, role: Role) => {
    setMyCompanies((prev) => {
      if (prev.find((p) => p.company.taxId === company.taxId)) return prev;
      return [...prev, { company, role }];
    });
  };
  const addApplication = (app: Application) => {
    setApplications((prev) => [app, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        currentRole,
        selectedCompany,
        myCompanies,
        applications,
        login,
        logout,
        setRole,
        selectCompany,
        addCompany,
        addApplication,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppStore must be used within an AppProvider");
  }
  return context;
}
