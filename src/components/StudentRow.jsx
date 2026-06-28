import { useState } from "react";

function StudentRow({ student, deleteStudent }) {

  const [confirm, setConfirm] = useState(false);

  return (

    <tr>

      <td>{student.roll}</td>

      <td>{student.name}</td>

      <td>{student.marks}</td>

      <td>

        {!confirm ? (

          <button
            className="delete-btn"
            onClick={() => setConfirm(true)}
          >
            Delete
          </button>

        ) : (

          <div className="flex justify-center gap-2">

            <button
             className="neon-btn w-20"
             onClick={() => deleteStudent(student.roll)}
        >
            Yes
          </button>

          <button
            className="delete-btn w-20"
            onClick={() => setConfirm(false)}
       >
            No
          </button>

          </div>

        )}

      </td>

    </tr>

  );
}

export default StudentRow;