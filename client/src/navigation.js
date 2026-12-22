export const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'students', label: 'Students', icon: 'students' },
  { id: 'courses', label: 'Courses', icon: 'courses' },
  { id: 'enrollments', label: 'Enrollments', icon: 'enrollment' },
  { id: 'attendance', label: 'Attendance', icon: 'attendance' }
];
export function currentPage() {
  const id = window.location.hash.slice(1);
  return navigation.some(item => item.id === id) ? id : 'dashboard';
}
