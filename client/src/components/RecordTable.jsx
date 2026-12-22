import { StudentTable } from './StudentTable';
import { Badge } from './Badge';
import { enrollmentLabel, gradeFor } from '../format';
export function RecordTable({ resource, records, actions }) {
  if (resource === 'students') return <StudentTable students={records} actions={actions} />;
  const columns = resource === 'courses' ? ['Code', 'Course', 'Department', 'Instructor', 'Credits']
    : resource === 'enrollments' ? ['Student', 'Course', 'Semester', 'Score', 'Grade']
    : ['Enrollment', 'Date', 'Status'];
  function cells(record) {
    if (resource === 'courses') return [record.code, record.title, record.department, record.instructor, record.credits];
    if (resource === 'enrollments') return [record.student?.name, record.course?.code, record.semester, record.score ?? '—', <Badge>{gradeFor(record.score)}</Badge>];
    return [enrollmentLabel(record.enrollment), record.date, <Badge>{record.status}</Badge>];
  }
  return <div className="table-scroll"><table><thead><tr>{columns.map(column => <th key={column}>{column}</th>)}<th>Actions</th></tr></thead>
    <tbody>{records.map(record => <tr key={record._id}>{cells(record).map((cell, index) => <td key={index}>{cell}</td>)}<td>{actions(record)}</td></tr>)}</tbody>
  </table></div>;
}
