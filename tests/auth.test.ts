import assert from 'node:assert';
import { hashPassword, verifyPassword, signJwtToken, verifyJwtToken } from '../lib/auth';
import { AuthService } from '../server/services/auth.service';
import { ROLE_PERMISSIONS, Permission } from '../server/types/auth.types';
import { withAuth } from '../server/middleware/auth.middleware';
import { ROLE } from '@prisma/client';

async function runAuthenticationTests() {
  console.info('\n==========================================');
  console.info('RUNNING AUTHENTICATION TESTS');
  console.info('==========================================');

  // Test 1: Password Hashing & Salt Verification
  const rawPassword = 'SecurePassword123!';
  const hashedPassword = await hashPassword(rawPassword);

  assert.notStrictEqual(rawPassword, hashedPassword, 'Password must not equal raw password');
  assert.strictEqual(hashedPassword.startsWith('$2'), true, 'Password hash must be valid bcrypt hash');
  console.info('✔ TEST 1 PASSED: Password hashed securely using bcrypt');

  // Test 2: Password Verification (Correct Password)
  const isMatch = await verifyPassword(rawPassword, hashedPassword);
  assert.strictEqual(isMatch, true, 'Valid password verification must return true');
  console.info('✔ TEST 2 PASSED: Valid password verification succeeded');

  // Test 3: Password Verification (Incorrect Password)
  const isWrongMatch = await verifyPassword('WrongPassword123!', hashedPassword);
  assert.strictEqual(isWrongMatch, false, 'Invalid password verification must return false');
  console.info('✔ TEST 3 PASSED: Invalid password rejected correctly');

  // Test 4: JWT Token Signing & Verification
  const userPayload = {
    userId: 'user-admin-123',
    email: 'admin@local.cms',
    role: 'ADMIN' as ROLE,
  };
  const token = signJwtToken(userPayload);
  assert.ok(token, 'JWT Token generated');

  const decoded = verifyJwtToken(token);
  assert.strictEqual(decoded?.userId, userPayload.userId);
  assert.strictEqual(decoded?.email, userPayload.email);
  assert.strictEqual(decoded?.role, userPayload.role);
  console.info('✔ TEST 4 PASSED: JWT signing and decoding verified');

  // Test 5: Invalid Token Handling
  const invalidDecoded = verifyJwtToken('invalid.garbage.token');
  assert.strictEqual(invalidDecoded, null, 'Invalid token must decode to null');
  console.info('✔ TEST 5 PASSED: Malformed/Invalid token rejected');
}

async function runAuthorizationTests() {
  console.info('\n==========================================');
  console.info('RUNNING AUTHORIZATION (RBAC) TESTS');
  console.info('==========================================');

  // Test 6: Role Permission Matrix - ADMIN
  assert.strictEqual(AuthService.hasPermission('ADMIN', 'MANAGE_USERS'), true);
  assert.strictEqual(AuthService.hasPermission('ADMIN', 'PUBLISH'), true);
  assert.strictEqual(AuthService.hasPermission('ADMIN', 'READ_ONLY'), true);
  console.info('✔ TEST 6 PASSED: ADMIN role permissions matrix verified');

  // Test 7: Role Permission Matrix - EDITOR
  assert.strictEqual(AuthService.hasPermission('EDITOR', 'CREATE_EDIT_CONTENT'), true);
  assert.strictEqual(AuthService.hasPermission('EDITOR', 'SUBMIT_CONTENT_FOR_REVIEW'), true);
  assert.strictEqual(AuthService.hasPermission('EDITOR', 'MANAGE_USERS'), false);
  assert.strictEqual(AuthService.hasPermission('EDITOR', 'APPROVE_REJECT'), false);
  console.info('✔ TEST 7 PASSED: EDITOR role permissions matrix verified');

  // Test 8: Role Permission Matrix - REVIEWER
  assert.strictEqual(AuthService.hasPermission('REVIEWER', 'REVIEW'), true);
  assert.strictEqual(AuthService.hasPermission('REVIEWER', 'APPROVE_REJECT'), true);
  assert.strictEqual(AuthService.hasPermission('REVIEWER', 'MANAGE_USERS'), false);
  assert.strictEqual(AuthService.hasPermission('REVIEWER', 'CREATE_EDIT_CONTENT'), false);
  console.info('✔ TEST 8 PASSED: REVIEWER role permissions matrix verified');

  // Test 9: Role Permission Matrix - VIEWER
  assert.strictEqual(AuthService.hasPermission('VIEWER', 'READ_ONLY'), true);
  assert.strictEqual(AuthService.hasPermission('VIEWER', 'CREATE_EDIT_CONTENT'), false);
  assert.strictEqual(AuthService.hasPermission('VIEWER', 'APPROVE_REJECT'), false);
  assert.strictEqual(AuthService.hasPermission('VIEWER', 'MANAGE_USERS'), false);
  console.info('✔ TEST 9 PASSED: VIEWER role permissions matrix verified');

  // Test 10: Server Middleware Unauthenticated Access (401 Unauthorized)
  const mockDummyHandler = async () => new Response(JSON.stringify({ ok: true }), { status: 200 });
  const protectedHandler = withAuth(mockDummyHandler, { allowedRoles: ['ADMIN'] });

  const unauthRequest = new Request('http://localhost:3000/api/admin/users', { method: 'GET' });
  const unauthResponse = await protectedHandler(unauthRequest);
  assert.strictEqual(unauthResponse.status, 401, 'Unauthenticated request must return HTTP 401');
  const unauthBody = await unauthResponse.json();
  assert.strictEqual(unauthBody.error.includes('Unauthorized'), true);
  console.info('✔ TEST 10 PASSED: Unauthenticated API request returned HTTP 401 Unauthorized');

  // Test 11: Server Middleware Forbidden Access (403 Forbidden)
  const viewerToken = signJwtToken({ userId: 'viewer-1', email: 'viewer@local.cms', role: 'VIEWER' });
  const forbiddenRequest = new Request('http://localhost:3000/api/admin/users', {
    method: 'GET',
    headers: { Authorization: `Bearer ${viewerToken}` },
  });
  const forbiddenResponse = await protectedHandler(forbiddenRequest);
  assert.strictEqual(forbiddenResponse.status, 403, 'Forbidden role request must return HTTP 403');
  const forbiddenBody = await forbiddenResponse.json();
  assert.strictEqual(forbiddenBody.error.includes('Forbidden'), true);
  console.info('✔ TEST 11 PASSED: VIEWER accessing ADMIN endpoint returned HTTP 403 Forbidden');

  // Test 12: Server Middleware Authorized Access (200 OK)
  const adminToken = signJwtToken({ userId: 'admin-1', email: 'admin@local.cms', role: 'ADMIN' });
  const authorizedRequest = new Request('http://localhost:3000/api/admin/users', {
    method: 'GET',
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const authorizedResponse = await protectedHandler(authorizedRequest);
  assert.strictEqual(authorizedResponse.status, 200, 'Authorized request must return HTTP 200');
  console.info('✔ TEST 12 PASSED: ADMIN accessing ADMIN endpoint returned HTTP 200 OK');

  // Test 13: EDITOR accessing REVIEWER endpoint (403 Forbidden)
  const reviewerProtectedHandler = withAuth(mockDummyHandler, { allowedRoles: ['ADMIN', 'REVIEWER'] });
  const editorToken = signJwtToken({ userId: 'editor-1', email: 'editor@local.cms', role: 'EDITOR' });
  const editorRequest = new Request('http://localhost:3000/api/approvals', {
    method: 'POST',
    headers: { Authorization: `Bearer ${editorToken}` },
  });
  const editorResponse = await reviewerProtectedHandler(editorRequest);
  assert.strictEqual(editorResponse.status, 403);
  console.info('✔ TEST 13 PASSED: EDITOR accessing REVIEWER endpoint returned HTTP 403 Forbidden');

  // Test 14: REVIEWER accessing REVIEWER endpoint (200 OK)
  const reviewerToken = signJwtToken({ userId: 'reviewer-1', email: 'reviewer@local.cms', role: 'REVIEWER' });
  const reviewerRequest = new Request('http://localhost:3000/api/approvals', {
    method: 'POST',
    headers: { Authorization: `Bearer ${reviewerToken}` },
  });
  const reviewerResponse = await reviewerProtectedHandler(reviewerRequest);
  assert.strictEqual(reviewerResponse.status, 200);
  console.info('✔ TEST 14 PASSED: REVIEWER accessing REVIEWER endpoint returned HTTP 200 OK');
}

async function main() {
  try {
    await runAuthenticationTests();
    await runAuthorizationTests();
    console.info('\n==========================================');
    console.info('ALL 14 AUTHENTICATION & AUTHORIZATION TESTS PASSED');
    console.info('==========================================\n');
    process.exit(0);
  } catch (error) {
    console.error('TEST FAILED:', error);
    process.exit(1);
  }
}

main();
