import { create } from "zustand";

type DataRow = Record<string, any>;

type DataStore = {
  rawData: DataRow[];
  setRawData: (data: DataRow[]) => void;
};

export const useDataStore = create<DataStore>((set) => ({
  rawData: [],
  setRawData: (data) => set({ rawData: data }),
}));
