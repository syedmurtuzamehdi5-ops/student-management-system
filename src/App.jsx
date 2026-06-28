import { useState } from "react";
import "./index.css";

import Background from "./components/Background";
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    if (students.some((s) => s.roll === student.roll)) {
      alert("Roll Number already exists!");
      return;
    }

    setStudents((prev) => [...prev, student]);
  };

  const deleteStudent = (roll) => {
    setStudents((prev) => prev.filter((s) => s.roll !== roll));
  };

  return (
    <div className="aurora-bg min-h-screen relative overflow-hidden">

      <Background />

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12">

        <Header />

        <StudentForm addStudent={addStudent} />

        <StudentTable
          students={students}
          deleteStudent={deleteStudent}
        />

      </main>

    </div>
  );
}

export default App;