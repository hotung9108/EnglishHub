import test from 'node:test';
import assert from 'node:assert/strict';
import type { AxiosInstance, AxiosResponse } from 'axios';
import { apiCache } from '../core/cache';
import { AxiosHttpClientAdapter } from '../core/client';
import { MemoryTokenStorage } from '../core/token-storage';
import { AssignmentService } from '../services/assignment.service';
import { AuthService } from '../services/auth.service';
import { ClassService } from '../services/class.service';
import { ReportService } from '../services/report.service';
import { UserService } from '../services/user.service';
import type { ApiRequestOptions, IHttpClient } from '../interfaces/http.interface';

class SpyHttpClient implements IHttpClient {
  public lastGetOptions: ApiRequestOptions | undefined;

  async get<T>(_url: string, options?: ApiRequestOptions): Promise<T> {
    this.lastGetOptions = options;
    return { data: [], pagination: { page: 1, limit: 20, total: 0 } } as unknown as T;
  }
  async post<T>(): Promise<T> { return {} as T; }
  async put<T>(): Promise<T> { return {} as T; }
  async patch<T>(): Promise<T> { return {} as T; }
  async delete<T>(): Promise<T> { return {} as T; }
  async request<T>(): Promise<T> { return {} as T; }
  async getRaw<T>(): Promise<AxiosResponse<T>> { return {} as AxiosResponse<T>; }
}

test('FE-115 - read-heavy services enable 30s client cache by default and allow skipCache override', async () => {
  const http = new SpyHttpClient();
  const reportSvc = new ReportService(http);
  const classSvc = new ClassService(http);
  const assignmentSvc = new AssignmentService(http);
  const userSvc = new UserService(http);

  await reportSvc.getOverview();
  assert.strictEqual(http.lastGetOptions?.useCache, true);
  assert.strictEqual(http.lastGetOptions?.cacheTtlMs, 30000);

  await classSvc.list();
  assert.strictEqual(http.lastGetOptions?.useCache, true);

  await assignmentSvc.listAssignments(1);
  assert.strictEqual(http.lastGetOptions?.useCache, true);

  await userSvc.listUsers();
  assert.strictEqual(http.lastGetOptions?.useCache, true);

  await userSvc.listUsers({}, { skipCache: true });
  assert.strictEqual(http.lastGetOptions?.skipCache, true);
});

test('FE-115 - AxiosHttpClientAdapter caches GETs, invalidates on mutation, and logout clears apiCache', async () => {
  apiCache.invalidate();
  let getCalls = 0;

  const fakeAxios = {
    get: async () => {
      getCalls += 1;
      return { data: { call: getCalls } } as AxiosResponse;
    },
    post: async () => ({ data: { ok: true } } as AxiosResponse),
    put: async () => ({ data: { ok: true } } as AxiosResponse),
    patch: async () => ({ data: { ok: true } } as AxiosResponse),
    delete: async () => ({ data: { ok: true } } as AxiosResponse),
    request: async () => ({ data: { ok: true } } as AxiosResponse),
  } as unknown as AxiosInstance;

  const adapter = new AxiosHttpClientAdapter(fakeAxios);

  const first = await adapter.get<{ call: number }>('/reports/overview', { useCache: true, cacheTtlMs: 30000 });
  const second = await adapter.get<{ call: number }>('/reports/overview', { useCache: true, cacheTtlMs: 30000 });
  assert.strictEqual(first.call, 1);
  assert.strictEqual(second.call, 1);
  assert.strictEqual(getCalls, 1);

  // Mutation invalidates cache
  await adapter.post('/classes', { name: 'New' });
  const third = await adapter.get<{ call: number }>('/reports/overview', { useCache: true, cacheTtlMs: 30000 });
  assert.strictEqual(third.call, 2);
  assert.strictEqual(getCalls, 2);

  // Logout clears cache even if API call fails
  const failingLogoutHttp = new SpyHttpClient();
  failingLogoutHttp.post = async () => { throw new Error('network'); };
  const authSvc = new AuthService(failingLogoutHttp, new MemoryTokenStorage());
  await assert.rejects(() => authSvc.logout());
  assert.strictEqual(apiCache.size(), 0);
});
