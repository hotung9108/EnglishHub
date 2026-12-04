import { httpClient } from '../core/client';
import { RequestCanceledError, TimeoutError } from '../core/errors';
import type { MessageResponse, PaginationResponse } from '../interfaces/api-response.interface';
import type { ApiRequestOptions, IHttpClient } from '../interfaces/http.interface';

export type { MessageResponse } from '../interfaces/api-response.interface';

export type AssignmentId = number;
export type AssignmentStatus = 'DRAFT' | 'PUBLISHED' | 'CLOSED';
export type AssignmentSkill = 'READING' | 'LISTENING' | 'WRITING' | 'SPEAKING';

export interface AssignmentSummary {
  id: AssignmentId;
  title: string;
  status: AssignmentStatus;
  closeAt: string;
  skills: AssignmentSkill[];
  openAt?: string | null;
  maxSubmissions?: number | null;
}

export interface AssignmentModuleSummary {
  id: number;
  skill: AssignmentSkill;
}

export interface AssignmentDetail {
  id: AssignmentId;
  title: string;
  status: AssignmentStatus;
  description?: string | null;
  openAt?: string | null;
  closeAt?: string | null;
  maxSubmissions?: number | null;
  modules: AssignmentModuleSummary[];
}

export type AssignmentPagination = PaginationResponse;

export interface AssignmentListParams {
  status?: AssignmentStatus | string;
  page?: number;
  limit?: number;
}

export interface AssignmentListResponse {
  data: AssignmentSummary[];
  pagination: AssignmentPagination;
}

export interface CreateAssignmentPayload {
  title: string;
  description?: string;
  openAt: string;
  closeAt: string;
  maxSubmissions: number;
}

export interface UpdateAssignmentPayload {
  title?: string;
  description?: string;
  openAt?: string;
  closeAt?: string;
  maxSubmissions?: number;
}

export interface CreatedAssignmentResponse extends MessageResponse {
  id: AssignmentId;
}

const clampPage = (page = 1): number => {
  return Number.isFinite(page) ? Math.max(1, Math.floor(page)) : 1;
};

const clampLimit = (limit = 20): number => {
  return Number.isFinite(limit) ? Math.min(100, Math.max(1, Math.floor(limit))) : 20;
};

export function buildAssignmentListParams(params: AssignmentListParams = {}) {
  const status = params.status?.toString().trim();
  return {
    page: clampPage(params.page),
    limit: clampLimit(params.limit),
    ...(status ? { status } : {}),
  };
}

export class AssignmentService {
  private readonly http: IHttpClient;

  constructor(http: IHttpClient = httpClient) {
    this.http = http;
  }

  async listAssignments(
    classId: number,
    params: AssignmentListParams = {},
    options?: ApiRequestOptions
  ): Promise<AssignmentListResponse> {
    const response = await this.http.get<AssignmentListResponse>(
      `/classes/${classId}/assignments`,
      {
        useCache: true,
        cacheTtlMs: 30000,
        ...options,
        params: buildAssignmentListParams(params),
      }
    );

    return {
      data: response.data ?? [],
      pagination: {
        page: response.pagination?.page ?? clampPage(params.page),
        limit: response.pagination?.limit ?? clampLimit(params.limit),
        total: response.pagination?.total ?? 0,
      },
    };
  }

  async createAssignment(
    classId: number,
    payload: CreateAssignmentPayload,
    options?: ApiRequestOptions
  ): Promise<CreatedAssignmentResponse> {
    return this.http.post<CreatedAssignmentResponse>(`/classes/${classId}/assignments`, payload, options);
  }

  async getAssignment(
    assignmentId: AssignmentId,
    options?: ApiRequestOptions
  ): Promise<AssignmentDetail> {
    return this.http.get<AssignmentDetail>(`/assignments/${assignmentId}`, {
      useCache: true,
      cacheTtlMs: 30000,
      ...options,
    });
  }

  async updateAssignment(
    assignmentId: AssignmentId,
    payload: UpdateAssignmentPayload,
    options?: ApiRequestOptions
  ): Promise<MessageResponse> {
    return this.http.put<MessageResponse>(`/assignments/${assignmentId}`, payload, options);
  }

  async deleteAssignment(
    assignmentId: AssignmentId,
    options?: ApiRequestOptions
  ): Promise<MessageResponse> {
    return this.http.delete<MessageResponse>(`/assignments/${assignmentId}`, options);
  }

  async updateAssignmentStatus(
    assignmentId: AssignmentId,
    status: AssignmentStatus,
    options?: ApiRequestOptions & { reopen?: { closeAt?: string } }
  ): Promise<MessageResponse> {
    const { reopen, ...httpOptions } = options ?? {};
    const closeAt = reopen?.closeAt;

    if (closeAt !== undefined && status !== 'PUBLISHED') {
      throw new TypeError('A new deadline requires a PUBLISHED status.');
    }

    try {
      return await this.http.patch<MessageResponse>(
        `/assignments/${assignmentId}/status`,
        closeAt === undefined ? { status } : { status, closeAt },
        options === undefined ? undefined : httpOptions
      );
    } catch (error) {
      const cause = error instanceof RequestCanceledError ? error.rawError : null;
      if (cause && typeof cause === 'object' && 'code' in cause && cause.code === 'ECONNABORTED'
        && (!('response' in cause) || cause.response == null)) {
        throw new TimeoutError(undefined, cause);
      }
      throw error;
    }
  }

  async exportSubmissionsExcel(
    assignmentId: AssignmentId,
    options?: ApiRequestOptions
  ): Promise<Blob> {
    return this.http.get<Blob>(
      `/assignments/${assignmentId}/submissions/export`,
      {
        responseType: 'blob',
        timeout: 15000,
        headers: {
          Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, text/csv',
          ...(options?.headers || {})
        },
        ...options,
      }
    );
  }
}

export const assignmentService = new AssignmentService();
