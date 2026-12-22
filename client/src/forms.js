export const definitions = {
  students: {
    title: 'Students', singular: 'student', description: 'Manage the student directory and academic profiles.',
    fields: [
      { key: 'name', label: 'Full name' }, { key: 'rollNumber', label: 'Roll number' },
      { key: 'email', label: 'Email', type: 'email' }, { key: 'department', label: 'Department' },
      { key: 'year', label: 'Academic year', type: 'number', min: 1, max: 6, initial: 1 },
      { key: 'status', label: 'Status', options: ['Active', 'Inactive'], initial: 'Active' }
    ]
  },
  courses: {
    title: 'Courses', singular: 'course', description: 'Maintain the course catalog and teaching assignments.',
    fields: [
      { key: 'code', label: 'Course code' }, { key: 'title', label: 'Course title' },
      { key: 'department', label: 'Department' }, { key: 'instructor', label: 'Instructor' },
      { key: 'credits', label: 'Credits', type: 'number', min: 1, max: 12, initial: 3 }
    ]
  },
  enrollments: {
    title: 'Enrollments', singular: 'enrollment', description: 'Register students for courses and record scores.',
    fields: [
      { key: 'student', label: 'Student', source: 'students' }, { key: 'course', label: 'Course', source: 'courses' },
      { key: 'semester', label: 'Semester', type: 'number', min: 1, max: 12, initial: 1 },
      { key: 'score', label: 'Score out of 100', type: 'number', min: 0, max: 100, optional: true }
    ]
  },
  attendance: {
    title: 'Attendance', singular: 'attendance record', description: 'Record daily attendance for enrolled students.',
    fields: [
      { key: 'enrollment', label: 'Enrollment', source: 'enrollments' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'status', label: 'Status', options: ['Present', 'Absent', 'Late'], initial: 'Present' }
    ]
  }
};
