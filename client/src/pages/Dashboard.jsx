import { useResource } from '../hooks/useResource';
import { Feedback } from '../components/Feedback';
import { MetricCard } from '../components/MetricCard';
import { StudentTable } from '../components/StudentTable';
export function Dashboard() {
  const { data, loading, error, refresh } = useResource('summary');
  return <>
    <section className="welcome">
      <div className="eyebrow">ACADEMIC OVERVIEW</div>
      <h2>Your academic workspace</h2>
      <p>Track student records, courses and attendance in one place.</p>
      <div className="welcome-art" aria-hidden="true"><span></span><span></span><span></span></div>
    </section>
    <Feedback loading={loading} error={error} onRetry={refresh} />
    {!loading && !error && data && <>
      <div className="section-heading"><div><div className="eyebrow muted">AT A GLANCE</div><h2>Overview</h2></div></div>
      <div className="metrics">
        <MetricCard icon="students" label="Students" value={data.students} detail={data.activeStudents + ' active students'} tone="blue" />
        <MetricCard icon="courses" label="Courses" value={data.courses} detail="Courses in catalog" tone="violet" />
        <MetricCard icon="enrollment" label="Enrollments" value={data.enrollments} detail="Semester registrations" tone="amber" />
        <MetricCard icon="attendance" label="Attendance" value={data.attendanceRate == null ? null : data.attendanceRate + '%'} detail="Present or late" tone="mint" />
      </div>
      <section className="panel">
        <div className="panel-heading"><div><h2>Recent students</h2><p>Latest additions to the student directory</p></div><a className="text-link" href="#students">View all →</a></div>
        {data.recent.length ? <StudentTable students={data.recent} /> : <Feedback empty />}
      </section>
      <div className="score-note">Average recorded score <strong>{data.averageScore == null ? 'Not recorded' : data.averageScore + ' / 100'}</strong></div>
    </>}
  </>;
}
