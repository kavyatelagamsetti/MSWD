import React, { useState } from 'react';
import StudentAttendance from './StudentAttendance';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice', branch: 'CSE', isAbsent: false },
    { id: 2, name: 'Bob', branch: 'ECE', isAbsent: true },
    { id: 3, name: 'Charlie', branch: 'ME', isAbsent: false },
  ]);

  const toggleAttendance = (id) => {
    const updatedStudents = students.map(student =>
      student.id === id ? { ...student, isAbsent: !student.isAbsent } : student
    );
    setStudents(updatedStudents);
  };

  return (
    <div>
      <h1>Student Attendance</h1>
      <StudentAttendance students={students} onToggle={toggleAttendance} />
    </div>
  );
}

export default App;
