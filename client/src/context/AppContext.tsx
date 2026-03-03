import React, { createContext, useContext, useState, ReactNode } from "react";

export type Role = "user" | "doctor" | "admin";

export interface Appointment {
  id: string;
  tokenNumber: number;
  patientName: string;
  age: number;
  department: string;
  doctor: string;
  condition: "Routine" | "Stable" | "Critical";
  status: "Pending" | "In Progress" | "Completed";
  date: string;
}

interface AppState {
  role: Role | null;
  setRole: (role: Role | null) => void;
  appointments: Appointment[];
  addAppointment: (apt: Omit<Appointment, "id" | "tokenNumber" | "status" | "date">) => number;
  updateStatus: (id: string, status: Appointment["status"]) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

let tokenCounter = 1000;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const addAppointment = (apt: Omit<Appointment, "id" | "tokenNumber" | "status" | "date">) => {
    const token = ++tokenCounter;
    const newApt: Appointment = {
      ...apt,
      id: crypto.randomUUID(),
      tokenNumber: token,
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };
    setAppointments((prev) => [...prev, newApt]);
    return token;
  };

  const updateStatus = (id: string, status: Appointment["status"]) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  return (
    <AppContext.Provider value={{ role, setRole, appointments, addAppointment, updateStatus }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppState must be inside AppProvider");
  return ctx;
};
