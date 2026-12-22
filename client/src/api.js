export async function request(path, options = {}) {
  const response = await fetch('/api/' + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  if (response.status === 204) return null;
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export const createRecord = (resource, data) => request(resource, { method: 'POST', body: JSON.stringify(data) });
export const updateRecord = (resource, id, data) => request(resource + '/' + id, { method: 'PATCH', body: JSON.stringify(data) });
export const deleteRecord = (resource, id) => request(resource + '/' + id, { method: 'DELETE' });
