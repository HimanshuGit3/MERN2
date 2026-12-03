import { useState } from "react";
import { students } from "./data/students";
import StudentCard from "./components/StudentCard";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Profile Directory</h1>
      <input
        type="text"
        placeholder="Search by name or roll number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <div className="grid">
        {filtered.length > 0 ? (
          filtered.map((student) => (
            <StudentCard key={student.id} {...student} />
          ))
        ) : (
          <p className="no-results">No students found.</p>
        )}
      </div>
    </div>
  );
}

export default App;