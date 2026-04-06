import { ipcMain } from "electron";
import { calculateDrone } from "../../core/recommendation/engine";

export function registerDroneIPC() {
  ipcMain.handle("calculate-drone", (_, input) => {
    return calculateDrone(input);
  });
}
