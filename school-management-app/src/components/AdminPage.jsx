import React, { useState } from 'react';

export default function AdminPage() {
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", class: "JSS1", status: "Active" },
    { id: 2, name: "Jane Smith", class: "SS2", status: "Graduated" }
  ]);

  const [newStudent, setNewStudent] = useState({ name: "", class: "", status: "Active" });

  const addStudent = () => {
    if (newStudent.name && newStudent.class) {
      setStudents([
        ...students,
        { ...newStudent, id: students.length + 1 }
      ]);
      setNewStudent({ name: "", class: "", status: "Active" });
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Admin Portal</h1>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Add Student</h2>
        <input
          type="text"
          placeholder="Name"
          value={newStudent.name}
          onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
          className="border p-2 mr-2 mb-2"
        />
        <input
          type="text"
          placeholder="Class"
          value={newStudent.class}
          onChange={(e) => setNewStudent({ ...newStudent, class: e.target.value })}
          className="border p-2 mr-2 mb-2"
        />
        <button onClick={addStudent} className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Student
        </button>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">Student List</h2>
        <ul>
          {students.map((student) => (
            <li key={student.id} className="mb-2">
              {student.name} — {student.class} — {student.status}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
