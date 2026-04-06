import { create } from "zustand";

type DroneState = {
  payload: number;
  result: any;

  setPayload: (value: number) => void;
  setResult: (data: any) => void;
};

export const useDroneStore = create<DroneState>()((set) => ({
  payload: 0,
  result: null,

  setPayload: (value) => set({ payload: value }),
  setResult: (data) => set({ result: data }),
}));
