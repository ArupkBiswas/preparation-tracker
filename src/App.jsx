import { useState } from "react"
import DSATracker from "./dsa-questions"
import PrepSchedule from "./prep-schedule"

export default function App() {
  const [page, setPage] = useState("tracker")

  return (
    <div>
      <div style={{ display: "flex", gap: "12px", padding: "12px 20px", background: "#0A0A0F" }}>
        <button onClick={() => setPage("tracker")}
          style={{ padding: "6px 14px", background: page === "tracker" ? "#6366F1" : "#1A1A2E", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontFamily: "monospace" }}>
          DSA Tracker
        </button>
        <button onClick={() => setPage("schedule")}
          style={{ padding: "6px 14px", background: page === "schedule" ? "#6366F1" : "#1A1A2E", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontFamily: "monospace" }}>
          Prep Schedule
        </button>
      </div>
      {page === "tracker" ? <DSATracker /> : <PrepSchedule />}
    </div>
  )
}