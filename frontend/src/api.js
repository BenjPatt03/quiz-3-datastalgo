const DEFAULT_API_URL = "http://127.0.0.1:8000/api";

const normalizeBaseUrl = (url) => String(url || "").trim().replace(/\/+$/, "");
const normalizePath = (path) => {
  const value = String(path || "").trim();
  if (!value) return "/";
  return value.startsWith("/") ? value : `/${value}`;
};

const API_URL = normalizeBaseUrl(process.env.REACT_APP_API_URL || DEFAULT_API_URL);

export const buildHeaders = (token, isJson = true) => {
  const headers = {};
  if (isJson) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
};

export const apiRequest = async ({
  path,
  method = "GET",
  token,
  body,
  isJson = true,
}) => {
  const url = `${API_URL}${normalizePath(path)}`;

  let response;
  try {
    response = await fetch(url, {
      method,
      headers: buildHeaders(token, isJson),
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    // In browsers, network/CORS/DNS issues often surface as: TypeError: Failed to fetch
    const message =
      error?.message === "Failed to fetch"
        ? `Unable to reach the API at ${API_URL}. Make sure the Django backend is running on ${DEFAULT_API_URL.replace(
            /\/api$/,
            ""
          )}.`
        : `Network error while calling ${url}: ${error?.message || String(error)}`;
    throw new Error(message);
  }

  if (!response.ok) {
    let errorMessage = "Request failed";
    try {
      const errorData = await response.json();
      errorMessage =
        errorData.detail || errorData.message || JSON.stringify(errorData);
    } catch (error) {
      try {
        const text = await response.text();
        errorMessage = text || response.statusText;
      } catch (innerError) {
        errorMessage = response.statusText;
      }
    }
    throw new Error(errorMessage);
  }

  if (response.status === 204) return null;
  return response.json();
};
