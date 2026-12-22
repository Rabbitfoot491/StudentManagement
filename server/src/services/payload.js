import { AppError } from '../domain/errors.js';
import { isCalendarDate } from '../domain/attendance.js';
export function selectPayload(body, fields) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new AppError(400, 'Expected an object');
  const data = Object.fromEntries(fields.filter(field => Object.hasOwn(body, field)).map(field => [field, body[field]]));
  if (!Object.keys(data).length) throw new AppError(400, 'No editable fields supplied');
  if (data.date !== undefined && !isCalendarDate(data.date)) throw new AppError(400, 'Invalid calendar date');
  return data;
}
