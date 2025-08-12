import React, { useState } from "react";
import logo from "./logo.svg";
import "./App.css";

function App() {
  const [localSalesCount, setLocalSalesCount] = useState("");
  const [foreignSalesCount, setForeignSalesCount] = useState("");
  const [averageSaleAmount, setAverageSaleAmount] = useState("");

  const [totalFcamaraCommission, setTotalFcamaraCommission] = useState(0);
  const [totalCompetitorCommission, setTotalCompetitorCommission] = useState(0);

  const calculate = async (e) => {
    e.preventDefault();

    const requestBody = {
      LocalSalesCount: Number(localSalesCount),
      ForeignSalesCount: Number(foreignSalesCount),
      AverageSaleAmount: Number(averageSaleAmount),
    };

    try {
      const response = await fetch("https://localhost:5000/Commision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      setTotalFcamaraCommission(data.fCamaraCommissionAmount);
      setTotalCompetitorCommission(data.competitorCommissionAmount);
    } catch (err) {
      console.error("Error fetching commission:", err);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <div>
        </div>
        <form onSubmit={calculate}>
          <label htmlFor="localSalesCount">Local Sales Count</label>
          <input
            name="localSalesCount"
            value={localSalesCount}
            onChange={(e) => setLocalSalesCount(e.target.value)}
          /><br />

          <label htmlFor="foreignSalesCount">Foreign Sales Count</label>
          <input
            name="foreignSalesCount"
            value={foreignSalesCount}
            onChange={(e) => setForeignSalesCount(e.target.value)}
          /><br />

          <label htmlFor="averageSaleAmount">Average Sale Amount</label>
          <input
            name="averageSaleAmount"
            value={averageSaleAmount}
            onChange={(e) => setAverageSaleAmount(e.target.value)}
          /><br />

          <button type="submit">Calculate</button>
        </form>
      </header>

      <div>
        <h3>Results</h3>
        <p>Total FCamara commission: {totalFcamaraCommission}</p>
        <p>Total Competitor commission: {totalCompetitorCommission}</p>
      </div>
    </div>
  );
}

export default App;
