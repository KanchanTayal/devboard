import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState("Checking backend...");

  useEffect(() => {
    fetch("/api/health")
      .then((response) => {
        if (!response.ok) throw new Error("Backend unavailable");
        return response.json();
      })
      .then((data) => setStatus(data.message))
      .catch(() => setStatus("Backend connection failed"));
  }, []);

  return (
    <main>
      <h1>DevBoard</h1>
      <h2>Full Stack Application</h2>
      <p>Frontend: React</p>
      <p>Backend: {status}</p>
    </main>
  );
}
