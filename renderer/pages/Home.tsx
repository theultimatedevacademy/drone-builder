import { useDroneStore } from "../store/useDroneStore";

export default function Home() {
  const payload = useDroneStore((s) => s.payload);
  const setPayload = useDroneStore((s) => s.setPayload);
  const setResult = useDroneStore((s) => s.setResult);
  const result = useDroneStore((s) => s.result);

  const handleCalculate = async () => {
    const res = await window.electronAPI.calculateDrone({
      payload,
    });

    setResult(res);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">🚀 Drone Builder</h1>

        {/* Input Section */}
        <div className="flex items-center gap-4">
          <input
            type="number"
            value={payload}
            onChange={(e) => setPayload(Number(e.target.value))}
            placeholder="Payload (kg)"
            className="p-2 rounded bg-gray-800 border border-gray-600 w-40"
          />

          <button
            onClick={handleCalculate}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
          >
            Calculate
          </button>
        </div>

        {/* Result Section */}
        {result && (
          <div className="bg-gray-800 p-4 rounded border border-gray-600">
            <h2 className="text-lg font-semibold mb-2">Result</h2>

            <div className="space-y-1">
              <p>
                📦 Total Weight: <b>{result.totalWeight} kg</b>
              </p>
              <p>
                ⚡ Required Thrust: <b>{result.requiredThrust} N</b>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
