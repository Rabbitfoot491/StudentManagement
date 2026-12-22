const paths = {
  dashboard: 'M3 3h8v8H3z M13 3h8v5h-8z M3 13h8v8H3z M13 10h8v11h-8z',
  students: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 21v-2a4 4 0 0 0-3-3.9 M16 3.2a4 4 0 0 1 0 7.6',
  courses: 'M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2z M12 7v14',
  enrollment: 'M8 3h8v4H8z M6 5H4v16h16V5h-2 M8 12h8 M8 16h6',
  attendance: 'M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18 M8 16l3 3 5-6',
  plus: 'M12 5v14 M5 12h14',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13 M15 15l6 6',
  edit: 'M4 20l4-1 12-12-3-3L5 16z M14 7l3 3',
  trash: 'M4 7h16 M9 7V4h6v3 M7 7l1 14h8l1-14 M10 10v8 M14 10v8',
  close: 'M6 6l12 12 M18 6L6 18',
  chart: 'M4 20h16 M7 16v-5 M12 16V5 M17 16V8',
  cap: 'M2 9l10-5 10 5-10 5z M6 11v6c4 3 8 3 12 0v-6 M22 9v7'
};
export function Icon({ name, size = 20, ...props }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name]} /></svg>;
}
