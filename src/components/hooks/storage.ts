import { createContext, useContext } from "react";
import { Storage } from "../../data/storage";

const storageContext = createContext<Storage | null>(null);

export const StorageContextProvider = storageContext.Provider;

export function useStorage() {
  const ctx = useContext(storageContext);
  if (!ctx) {
    throw new Error("!");
  }

  return ctx;
}
