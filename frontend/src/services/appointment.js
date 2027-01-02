
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function appointmentRequest(path, options = {}) {
  let response;

  const isFormData = options.body instanceof FormData;

  try {
    response = await fetch(`${API_BASE_URL}/appointments${path}`, {
      ...options,
      credentials: "include",
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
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
  const isFormData = appointmentData instanceof FormData;

  return appointmentRequest("/", {
    method: "POST",
    body: isFormData
      ? appointmentData
      : JSON.stringify(appointmentData),
  });
}

// Get logged-in customer's appointments
export function getMyAppointments() {
  return appointmentRequest("/my", {
    method: "GET",
  });
}

// Get all appointments (Admin only)
export function getAllAppointments() {
  return appointmentRequest("/admin", {
    method: "GET",
  });
}


// Get all registered technicians (Admin only)
export function getTechnicians() {
  return appointmentRequest("/technicians", {
    method: "GET",
  });
}

// Assign or reassign a technician to an appointment (Admin only)
export function assignTechnician(appointmentId, technicianId) {
  return appointmentRequest(`/${appointmentId}/assign`, {
    method: "PATCH",
    body: JSON.stringify({
      technician_id: Number(technicianId),
    }),
  });
}

// Get jobs assigned to the logged-in technician
export function getMyJobs() {
  return appointmentRequest("/technician/my-jobs", {
    method: "GET",
  });
}

// Update repair status of an assigned job (Technician only)
export function updateMyJobStatus(appointmentId, status) {
  return appointmentRequest(`/technician/${appointmentId}/status`, {
    method: "PATCH",
    body: JSON.stringify({
      status,
    }),
  });
}

// Cancel own appointment (Customer only)
export function cancelMyAppointment(appointmentId) {
  return appointmentRequest(`/${appointmentId}/cancel`, {
    method: "PATCH",
  });
}

// Reschedule own appointment (Customer only)
export function rescheduleMyAppointment(
  appointmentId,
  preferred_date,
  preferred_time
) {
  return appointmentRequest(`/${appointmentId}/reschedule`, {
    method: "PATCH",
    body: JSON.stringify({
      preferred_date,
      preferred_time,
    }),
  });
}
