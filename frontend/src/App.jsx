
import { useEffect, useState } from "react";
import { Activity, Brain, CheckCircle } from "lucide-react";
import API from "./services/api";

function App() {
  const [serverStatus, setServerStatus] = useState("Checking...");

  useEffect(() => {
    const checkServer = async () => {
      try {
        const response = await API.get("/health");

        if (response.data.success) {
          setServerStatus("Connected");
        }
      } catch (error) {
        console.error("Backend connection failed:", error);
        setServerStatus("Disconnected");
      }
    };

    checkServer();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800">

      <header className="border-b border-slate-200 bg-white px-8 py-5">
        <div className="mx-auto flex max-w-6xl items-center gap-3">

          <div className="rounded-xl bg-emerald-600 p-2 text-white">
            <Brain size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              DAYFLOW AI
            </h1>
            <p className="text-sm text-slate-500">
              Your life, organized. Your mind, at peace.
            </p>
          </div>

        </div>
      </header>

      <main className="mx-auto max-w-6xl px-8 py-16">

        <div className="mb-10">
          <p className="mb-2 font-medium text-emerald-600">
            YOUR PERSONAL AI ASSISTANT
          </p>

          <h2 className="text-4xl font-bold">
            Welcome to DAYFLOW.
          </h2>

          <p className="mt-3 text-slate-500">
            A smarter way to organize your everyday life.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <Activity className="mb-4 text-emerald-600" size={30} />

            <h3 className="text-lg font-semibold">
              Backend Status
            </h3>

            <div className="mt-4 flex items-center gap-2">

              {serverStatus === "Connected" ? (
                <CheckCircle className="text-emerald-600" size={20} />
              ) : (
                <Activity className="text-amber-500" size={20} />
              )}

              <span className="font-medium">
                {serverStatus}
              </span>

            </div>

          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <Brain className="mb-4 text-emerald-600" size={30} />

            <h3 className="text-lg font-semibold">
              AI Assistant
            </h3>

            <p className="mt-3 text-slate-500">
              AI integration will be added in a later phase.
            </p>

          </div>

        </div>

        <div className="mt-10 rounded-2xl bg-emerald-50 p-6">
          <h3 className="font-semibold text-emerald-800">
            Foundation in progress
          </h3>

          <p className="mt-2 text-sm text-emerald-700">
            DAYFLOW AI is being built one milestone at a time.
          </p>
        </div>

      </main>

    </div>
  );
}

export default App;
