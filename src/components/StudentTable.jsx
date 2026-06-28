import StudentRow from "./StudentRow";

function StudentTable({ students, deleteStudent }) {
  return (
    <div className="mt-10">

      {students.length === 0 ? (

        <div className="neon-card rounded-3xl p-12 text-center">

          <h2 className="text-2xl text-cyan-200">
            No Students Added Yet 🚀
          </h2>

          <p className="text-gray-300 mt-3">
            Add your first student using the form above.
          </p>

        </div>

      ) : (

        <div className="neon-card rounded-3xl overflow-hidden">

          <table className="w-full">

            <thead>

              <tr>

                <th>Roll No</th>

                <th>Name</th>

                <th>Marks</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {students.map((student) => (

                <StudentRow
                  key={student.roll}
                  student={student}
                  deleteStudent={deleteStudent}
                />

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default StudentTable;