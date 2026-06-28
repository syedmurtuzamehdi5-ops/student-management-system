import { useState } from "react";

function StudentForm({ addStudent }) {
  const [roll, setRoll] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!roll || !name || !marks) {
      alert("All fields are required!");
      return;
    }

    const m = Number(marks);

    if (m < 0 || m > 100) {
      alert("Marks must be between 0 and 100.");
      return;
    }

    addStudent({
      roll,
      name,
      marks: m,
    });

    setRoll("");
    setName("");
    setMarks("");
  };

  return (
    <div className="neon-card rounded-3xl p-8 mb-10">

      <h2 className="text-3xl font-bold text-cyan-300 mb-8">
        Add Student
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div>
            <label className="block text-cyan-200 mb-2">
              Roll Number
            </label>

            <input
              className="neon-input"
              type="text"
              placeholder="Enter the roll number"
              value={roll}
              onChange={(e) => setRoll(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-cyan-200 mb-2">
              Student Name
            </label>

            <input
              className="neon-input"
              type="text"
              placeholder="Enter the name of the student"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-cyan-200 mb-2">
              Marks (0-100)
            </label>

            <input
              className="neon-input"
              type="number"
              min="0"
              max="100"
              placeholder="Enter the marks (0-100)"
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
            />
          </div>

        </div>

        <button
          type="submit"
          className="neon-btn mt-8"
        >
          ➕ Add Student
        </button>

      </form>

    </div>
  );
}

export default StudentForm;