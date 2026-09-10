const API_BASE_URL = "/api/v1";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly code?: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiErrorPayload = {
  error?: {
    code?: string;
    message?: string;
  };
};

type ApiRequestOptions = Omit<RequestInit, "body" | "method">;

async function parsePayload<T>(response: Response): Promise<T | ApiErrorPayload | null> {
  const contentType = response.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return null;
  }

  return response.json() as Promise<T | ApiErrorPayload>;
}

async function request<T>(
  path: string,
  method: string,
  body?: unknown,
  options: ApiRequestOptions = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  if (body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const payload = await parsePayload<T>(response);

  if (!response.ok) {
    const errorPayload = payload as ApiErrorPayload | null;
    throw new ApiError(
      errorPayload?.error?.message ?? "Impossible de joindre le serveur.",
      errorPayload?.error?.code,
      response.status,
    );
  }

  return payload as T;
}

export const api = {
  get<T>(path: string, options?: ApiRequestOptions) {
    return request<T>(path, "GET", undefined, options);
  },

  post<T, TBody>(path: string, body: TBody, options?: ApiRequestOptions) {
    return request<T>(path, "POST", body, options);
  },

  put<T, TBody>(path: string, body: TBody, options?: ApiRequestOptions) {
    return request<T>(path, "PUT", body, options);
  },

  patch<T, TBody>(path: string, body: TBody, options?: ApiRequestOptions) {
    return request<T>(path, "PATCH", body, options);
  },

  delete<T>(path: string, options?: ApiRequestOptions) {
    return request<T>(path, "DELETE", undefined, options);
  },
};
