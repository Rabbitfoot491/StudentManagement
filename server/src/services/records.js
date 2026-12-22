import { resources } from '../resources.js';
import { AppError } from '../domain/errors.js';
import { requireId, checkReferences } from './references.js';
import { checkDeletion } from './deletion.js';
import { selectPayload } from './payload.js';
function decorate(query, resource) {
  for (const item of resource.populate || []) query = query.populate(item);
  return query;
}
export function listRecords(name) {
  const resource = resources[name];
  return decorate(resource.model.find().sort(resource.sort || { createdAt: -1 }), resource);
}
export async function saveRecord(name, body, id) {
  const resource = resources[name];
  const data = selectPayload(body, resource.fields);
  await checkReferences(data);
  if (!id) {
    const record = await resource.model.create(data);
    return decorate(resource.model.findById(record._id), resource);
  }
  requireId(id);
  const record = await decorate(resource.model.findByIdAndUpdate(id, data, { new: true, runValidators: true }), resource);
  if (!record) throw new AppError(404, 'Record not found');
  return record;
}
export async function removeRecord(name, id) {
  requireId(id);
  await checkDeletion(name, id);
  const record = await resources[name].model.findByIdAndDelete(id);
  if (!record) throw new AppError(404, 'Record not found');
}
