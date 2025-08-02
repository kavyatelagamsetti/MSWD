import React from 'react';

function StudentAttendance({ students, onToggle }) {
  return (
    <div>
      {students.map((student) => (
        <div key={student.id} style={{ marginBottom: '10px', border: '1px solid gray', padding: '10px' }}>
          <p><strong>ID:</strong> {student.id}</p>
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Branch:</strong> {student.branch}</p>
          <label>
            <input
              type="checkbox"
              checked={student.isAbsent}
              onChange={() => onToggle(student.id)}
            />
            Absent
          </label>
        </div>
      ))}
    </div>
  );
}

export default StudentAttendance;
