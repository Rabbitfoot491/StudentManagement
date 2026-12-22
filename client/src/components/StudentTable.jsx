import { Avatar, Badge } from './Badge';
export function StudentTable({ students, actions }) {
  return <div className="table-scroll"><table>
    <thead><tr><th>Student</th><th>Roll number</th><th>Department</th><th>Year</th><th>Status</th>{actions && <th>Actions</th>}</tr></thead>
    <tbody>{students.map(student => <tr key={student._id}>
      <td><div className="person"><Avatar name={student.name} /><div><strong>{student.name}</strong><small>{student.email}</small></div></div></td>
      <td>{student.rollNumber}</td><td>{student.department}</td><td>Year {student.year}</td>
      <td><Badge>{student.status}</Badge></td>{actions && <td>{actions(student)}</td>}
    </tr>)}</tbody>
  </table></div>;
}
