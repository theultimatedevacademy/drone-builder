export {};

declare global {
  interface Window {
    electronAPI: {
      calculateDrone: (input: any) => Promise<any>;
    };
  }
}
