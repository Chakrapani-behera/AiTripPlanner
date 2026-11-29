import { BACKEND_URL } from "../config/env";
import { ApiError } from "./ApiError";
const fetchWithAuth = async (
  endpoint: string,
  options: RequestInit = {},
  responseType: "json" | "blob" | "text" = "json"
) => {
  const response = await fetch(`${BACKEND_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (response.status === 401) {
    const refreshed = await fetch(
      `${BACKEND_URL}/api/auth/refresh-token`,
      {
        method: "POST",
        credentials: "include",
      }
    );

    if (!refreshed.ok) {
      throw new ApiError("Session expired", 401);
    }

    return fetchWithAuth(endpoint, options, responseType);
  }

  if (!response.ok) {
    let error = response.statusText || "Something went wrong";

    try {
      const text = await response.text();
      try {
        const data = JSON.parse(text);
        if (data) {
          error = data.error || data.message || error;
        }
      } catch {
        if (text) {
          const match = text.match(/<pre>(.*?)<\/pre>/);
          if (match && match[1]) {
            error = match[1].trim();
          } else if (!text.startsWith("<!DOCTYPE")) {
            error = text.slice(0, 150);
          }
        }
      }
    } catch {}

    throw new ApiError(error, response.status);
  }

  switch (responseType) {
    case "blob":
      return response.blob();

    case "text":
      return response.text();

    default:
      return response.json();
  }
};

export default fetchWithAuth;
