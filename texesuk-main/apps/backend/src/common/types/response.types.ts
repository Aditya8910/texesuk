export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  meta?: PaginationMeta;
  timestamp: string;
  path?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ErrorResponse {
  success: false;
  message: string;
  error: ErrorDetails;
  timestamp: string;
  path?: string;
}

export interface ErrorDetails {
  code: string;
  details?: unknown;
}
