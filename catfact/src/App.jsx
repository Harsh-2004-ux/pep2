import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [fact, setFact] = useState("Click the button to get a cat fact 🐱");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCatFact = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("https://catfact.ninja/fact");

      if (!res.ok) {
        throw new Error("API Error");
      }

      const data = await res.json();
      console.log("Cat Fact:", data.fact); // 👈 DEBUG
      setFact(data.fact);
    } catch (err) {
      setError("Failed to fetch cat fact 😿");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatFact();
  }, []);

  return (
    <div className="widget">
      <h2>🐱 Cat Fact</h2>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <p className="fact">{fact}</p>}

      <button onClick={fetchCatFact} disabled={loading}>
        Get New Fact
      </button>
    </div>
  );
}

export default App;
