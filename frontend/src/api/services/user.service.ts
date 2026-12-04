import { buildListParams } from '../../hooks/useUsers.utils';
import { httpClient } from '../core/client';
import type { MessageResponse, PaginationResponse } from '../interfaces/api-response.interface';
import type { ApiRequestOptions, IHttpClient } from '../interfaces/http.interface';

export type { MessageResponse } from '../interfaces/api-response.interface';

export type UserId = number;
export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT';

export interface UserProfile {
  id: UserId;
  fullName: string;
  email: string;
  role: UserRole;
  status: 'ACTIVE' | 'LOCKED' | 'INACTIVE';
  phone?: string;
  avatarUrl?: string;
  specialization?: string;
  studentCode?: string;
  dateOfBirth?: string;
  parentPhone?: string;
}

export interface UpdateOwnProfilePayload {
  fullName?: string;
  phone?: string;
  avatarUrl?: string;
}

export interface ChangePasswordPayload {
  currentPassword?: string;
  newPassword?: string;
}

type CreateUserBase = { fullName: string; email: string; password: string };

export type CreateUserPayload =
  | (CreateUserBase & { role: 'ADMIN' })
  | (CreateUserBase & { role: 'TEACHER'; specialization?: string })
  | (CreateUserBase & {
      role: 'STUDENT';
      studentCode?: string;
      dateOfBirth?: string;
      parentPhone?: string;
    });
export type CreatableRole = CreateUserPayload['role'];

export interface UpdateUserPayload {
  fullName?: string;
  phone?: string;
  role?: UserRole;
  specialization?: string;
  studentCode?: string;
  dateOfBirth?: string;
  parentPhone?: string;
}

export type UserListParams = { page?: number; limit?: number; q?: string; role?: UserRole };
export type UserListItem = Pick<UserProfile, 'id' | 'fullName' | 'email' | 'role' | 'status'>;
export type UserPagination = PaginationResponse;
export interface UserListResponse {
  data: UserListItem[];
  pagination: UserPagination;
}
export interface CreateUserResponse extends MessageResponse {
  user: Pick<UserListItem, 'id' | 'email' | 'role'>;
}
export interface AdminResetPasswordResponse {
  message: string;
  newPassword: string;
}

const USERS_ENDPOINT = '/admin/users';

export class UserService {
  private readonly http: IHttpClient;

  constructor(http: IHttpClient = httpClient) {
    this.http = http;
  }

  async getMyProfile(): Promise<UserProfile> {
    return this.http.get<UserProfile>('/users/me');
  }

  async updateMyProfile(payload: UpdateOwnProfilePayload): Promise<MessageResponse> {
    return this.http.put<MessageResponse>('/users/me', payload);
  }

  async changePassword(payload: ChangePasswordPayload): Promise<MessageResponse> {
    return this.http.patch<MessageResponse>('/users/me/password', payload);
  }

  async updateStatus(id: number, status: 'ACTIVE' | 'LOCKED'): Promise<UserProfile> {
    return this.http.patch<UserProfile>(`${USERS_ENDPOINT}/${id}/status`, { status });
  }

  async getAdminUserDetail(id: UserId, options?: ApiRequestOptions): Promise<UserProfile> {
    return this.http.get<UserProfile>(`${USERS_ENDPOINT}/${id}`, options);
  }

  async getUserById(
    id: UserId,
    hint?: { fullName?: string; email?: string },
    options?: ApiRequestOptions
  ): Promise<UserListItem | null> {
    try {
      const direct = await this.http.get<UserListItem>(`${USERS_ENDPOINT}/${id}`, options);
      if (direct && direct.id === id) {
        return direct;
      }
    } catch {
      // Backend direct endpoint GET /{id} may not be available yet; fallback gracefully
    }

    const searchQuery = hint?.email?.trim() || hint?.fullName?.trim();
    if (searchQuery) {
      try {
        const searchRes = await this.listUsers({ q: searchQuery, role: 'STUDENT', limit: 50 }, options);
        const matched = (searchRes.data || []).find((u: UserListItem) => u.id === id);
        if (matched) return matched;
      } catch {
        // Ignore and fallback to list scan
      }
    }

    try {
      const listRes = await this.listUsers({ role: 'STUDENT', limit: 100 }, options);
      const matchedFromList = (listRes.data || []).find((u: UserListItem) => u.id === id);
      if (matchedFromList) return matchedFromList;
    } catch {
      // Ignore
    }

    return null;
  }

  async listUsers(params: UserListParams = {}, options?: ApiRequestOptions): Promise<UserListResponse> {
    const response = await this.http.get<UserListResponse>(USERS_ENDPOINT, {
      useCache: true,
      cacheTtlMs: 30000,
      ...options,
      params: buildListParams(params),
    });
    return { data: response.data, pagination: { ...response.pagination } };
  }

  async createUser(payload: CreateUserPayload): Promise<CreateUserResponse> {
    return this.http.post<CreateUserResponse>(USERS_ENDPOINT, payload);
  }

  async updateUser(id: UserId, payload: UpdateUserPayload): Promise<MessageResponse> {
    return this.http.put<MessageResponse>(`${USERS_ENDPOINT}/${id}`, payload);
  }

  async deleteUser(id: UserId): Promise<MessageResponse> {
    return this.http.delete<MessageResponse>(`${USERS_ENDPOINT}/${id}`);
  }

  async resetPassword(id: UserId): Promise<AdminResetPasswordResponse> {
    return this.http.post<AdminResetPasswordResponse>(`${USERS_ENDPOINT}/${id}/reset-password`);
  }
}

export const userService = new UserService();
