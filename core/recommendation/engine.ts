// core/recommendation/engine.ts
export function calculateDrone(input: { payload: number }) {
  const totalWeight = input.payload + 5;
  const requiredThrust = totalWeight * 2;

  return { totalWeight, requiredThrust };
}
