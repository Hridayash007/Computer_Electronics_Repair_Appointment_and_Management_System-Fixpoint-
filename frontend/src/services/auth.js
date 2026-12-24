const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}/auth${path}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Unable to reach FixPoint. Check that the server is running.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "The request could not be completed.");
  }

  return data;
}

export function registerAccount({ name, email, password, role }) {
  return request("/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password, role }),
  });
}

export function loginAccount({ email, password, role }) {
  return request("/login", {
    method: "POST",
    body: JSON.stringify({ email, password, role }),
  });
}


export async function updateProfilePicture(file) {
  const formData = new FormData();
  formData.append("avatar", file);

  let response;

  try {
    response = await fetch(`${API_BASE_URL}/auth/profile-picture`, {
      method: "PATCH",
      credentials: "include",
      body: formData,
    });
  } catch {
    throw new Error(
      "Unable to reach FixPoint. Check that the server is running."
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Profile picture upload failed.");
  }

  return data;
}
