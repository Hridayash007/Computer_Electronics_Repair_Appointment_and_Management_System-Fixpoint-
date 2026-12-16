
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}/inventory${path}`, {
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
    throw new Error(data.message || "Inventory request failed.");
  }

  return data;
}

// Convert PostgreSQL field names to frontend field names.
function normalizePart(part) {
  return {
    ...part,
    reorderLevel: part.reorder_level,
  };
}

export async function getInventory() {
  const data = await request("");

  return data.parts.map(normalizePart);
}

export async function addInventoryPart(part) {
  const data = await request("", {
    method: "POST",
    body: JSON.stringify({
      name: part.name,
      category: part.category,
      stock: part.stock,
      reorder_level: part.reorderLevel,
    }),
  });

  return normalizePart(data.part);
}

export async function updateInventoryPart(id, part) {
  const data = await request(`/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      name: part.name,
      category: part.category,
      stock: part.stock,
      reorder_level: part.reorderLevel,
    }),
  });

  return normalizePart(data.part);
}

export function deleteInventoryPart(id) {
  return request(`/${id}`, {
    method: "DELETE",
  });
}
