
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function appointmentRequest(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}/appointments${path}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new Error(
      "Unable to reach FixPoint. Check that the server is running."
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || "Appointment request failed."
    );
  }

  return data;
}

// Book a new appointment
export function bookAppointment(appointmentData) {
  return appointmentRequest("/", {
    method: "POST",
    body: JSON.stringify(appointmentData),
  });
}

// Get logged-in customer's appointments
export function getMyAppointments() {
  return appointmentRequest("/my", {
    method: "GET",
  });
}
