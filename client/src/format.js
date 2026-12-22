export function enrollmentLabel(item) {
  return [item?.student?.name || 'Student', item?.course?.code || 'Course', 'Sem ' + (item?.semester ?? '—')].join(' · ');
}
export function optionLabel(source, item) {
  if (source === 'students') return item.name + ' (' + item.rollNumber + ')';
  if (source === 'courses') return item.code + ' — ' + item.title;
  return enrollmentLabel(item);
}
export function gradeFor(score) {
  if (score == null || score === '') return 'Ungraded';
  return score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F';
}
export function formValues(fields, record) {
  return Object.fromEntries(fields.map(field => {
    const value = record?.[field.key];
    return [field.key, field.source ? (value?._id || value || '') : (value ?? field.initial ?? '')];
  }));
}
export function formPayload(fields, values) {
  return Object.fromEntries(fields.map(field => [field.key,
    field.type === 'number' ? (values[field.key] === '' && field.optional ? null : Number(values[field.key])) : values[field.key]
  ]));
}
