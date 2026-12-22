import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';
import { app } from '../src/app.js';
test('linked academic records can be managed', { skip: !process.env.MONGODB_TEST_URI }, async () => {
  await mongoose.connect(process.env.MONGODB_TEST_URI);
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = 'http://127.0.0.1:' + server.address().port + '/api/';
  const created = [];
  async function call(path, method = 'GET', data) {
    const response = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json' },
      body: data === undefined ? undefined : JSON.stringify(data) });
    const body = response.status === 204 ? null : await response.json();
    return { status: response.status, body };
  }
  async function create(resource, data) {
    const result = await call(resource, 'POST', data);
    assert.equal(result.status, 201, JSON.stringify(result.body));
    created.push(resource + '/' + result.body._id);
    return result.body;
  }
  try {
    const suffix = randomUUID().slice(0, 8);
    const student = await create('students', { name: 'Test Student', rollNumber: 'T' + suffix,
      email: suffix + '@example.com', department: 'Computing', year: 1 });
    const course = await create('courses', { code: 'C' + suffix, title: 'Test Course',
      department: 'Computing', credits: 3, instructor: 'Test Instructor' });
    const enrollment = await create('enrollments', { student: student._id, course: course._id, semester: 1 });
    await create('attendance', { enrollment: enrollment._id, date: '2026-09-01', status: 'Present' });
    assert.equal((await call('students/' + student._id, 'DELETE')).status, 409);
    const updated = await call('enrollments/' + enrollment._id, 'PATCH', { score: 85 });
    assert.equal(updated.body.score, 85);
    assert.equal(updated.body.student.name, 'Test Student');
    assert.equal((await call('summary')).status, 200);
  } finally {
    for (const path of created.reverse()) await call(path, 'DELETE');
    await new Promise(resolve => server.close(resolve));
    await mongoose.disconnect();
  }
});
