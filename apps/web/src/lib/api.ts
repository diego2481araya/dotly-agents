const API_BASE = "http://localhost:8000"

export function getDotlyCredentials() {
  if (typeof window === "undefined") return { email: "", password: "" }
  return {
    email: localStorage.getItem("dotly_email") || "",
    password: localStorage.getItem("dotly_password") || "",
  }
}

export function isDotlyConnected() {
  const { email, password } = getDotlyCredentials()
  return Boolean(email && password)
}

export function setDotlyCredentials(email: string, password: string) {
  localStorage.setItem("dotly_email", email)
  localStorage.setItem("dotly_password", password)
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const { email, password } = getDotlyCredentials()
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-dotly-email": email,
      "x-dotly-password": password,
      ...(options.headers || {}),
    },
  })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json()
}
