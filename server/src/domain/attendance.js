export function attendanceRate(records) {
  if (!records.length) return null;
  const attended = records.filter(record => record.status !== 'Absent').length;
  return Math.round(attended / records.length * 1000) / 10;
}
export function isCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
