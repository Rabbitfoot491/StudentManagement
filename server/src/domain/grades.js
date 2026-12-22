export function gradeFor(score) {
  if (score == null) return 'Ungraded';
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}
export function averageScore(enrollments) {
  const scores = enrollments.map(item => item.score).filter(score => score != null);
  return scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length * 10) / 10 : null;
}
