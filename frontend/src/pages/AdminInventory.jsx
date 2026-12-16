
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";

import {
  getInventory,
  addInventoryPart,
  updateInventoryPart,
  deleteInventoryPart,
} from "../services/inventory";

function getPartStatus(part) {
  if (part.stock === 0) return "Out of stock";
  if (part.stock <= part.reorderLevel) return "Low stock";
  return "In stock";
}

function Inventory() {
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedPart, setSelectedPart] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    stock: "",
    reorderLevel: "",
  });

  let user = null;

  try {
    user = JSON.parse(sessionStorage.getItem("fixpointUser"));
  } catch {
    user = null;
  }

  // Load inventory from PostgreSQL
  useEffect(() => {
    async function loadInventory() {
      try {
        setLoading(true);
        setError("");

        const inventory = await getInventory();
        setParts(inventory);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (user?.role === "admin") {
      loadInventory();
    }
  }, []);

  if (!user || user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  const lowStockCount = parts.filter(
    (part) => part.stock > 0 && part.stock <= part.reorderLevel
  ).length;

  const outOfStockCount = parts.filter(
    (part) => part.stock === 0
  ).length;

  const openAddModal = () => {
    setSelectedPart(null);

    setFormData({
      name: "",
      category: "",
      stock: "",
      reorderLevel: "",
    });

    setError("");
    setShowModal(true);
  };

  const openStockModal = (part) => {
    setSelectedPart(part);

    setFormData({
      name: part.name,
      category: part.category,
      stock: String(part.stock),
      reorderLevel: String(part.reorderLevel),
    });

    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setSelectedPart(null);
  };

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  // Add or update inventory
  const handleSubmit = async (event) => {
    event.preventDefault();

    const stock = Number(formData.stock);
    const reorderLevel = Number(formData.reorderLevel);

    if (
      !formData.name.trim() ||
      !formData.category.trim() ||
      !Number.isInteger(stock) ||
      !Number.isInteger(reorderLevel) ||
      stock < 0 ||
      reorderLevel < 0
    ) {
      setError("Please enter valid inventory information.");
      return;
    }

    const partData = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      stock,
      reorderLevel,
    };

    try {
      setSaving(true);
      setError("");

      if (selectedPart) {
        const updatedPart = await updateInventoryPart(
          selectedPart.id,
          partData
        );

        setParts((current) =>
          current.map((part) =>
            part.id === updatedPart.id ? updatedPart : part
          )
        );
      } else {
        const newPart = await addInventoryPart(partData);

        setParts((current) => [newPart, ...current]);
      }

      setShowModal(false);
      setSelectedPart(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Delete inventory part
  const handleDeletePart = async (part) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${part.name}"?`
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteInventoryPart(part.id);

      setParts((current) =>
        current.filter((item) => item.id !== part.id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout>
      <main className="admin-inventory-page">
        <div className="admin-inventory-container">

          {/* Inventory Header */}
          <header className="inventory-header">
            <div>
              <span className="admin-page-label">
                FIXPOINT ADMINISTRATION
              </span>

              <h1>Inventory</h1>

              <p>
                Manage spare parts and monitor stock levels.
              </p>
            </div>

            <button
              type="button"
              className="inventory-add-button"
              onClick={openAddModal}
            >
              + Add Part
            </button>
          </header>

          {error && (
            <p role="alert" className="inventory-error">
              {error}
            </p>
          )}

          {/* Inventory Statistics */}
          <section className="inventory-stats">
            <div className="inventory-stat-card">
              <h2>{parts.length}</h2>
              <p>Parts tracked</p>
            </div>

            <div className="inventory-stat-card">
              <h2 className="inventory-warning-number">
                {lowStockCount}
              </h2>
              <p>Low stock</p>
            </div>

            <div className="inventory-stat-card">
              <h2 className="inventory-danger-number">
                {outOfStockCount}
              </h2>
              <p>Out of stock</p>
            </div>
          </section>

          {/* Inventory Table */}
          <section className="inventory-table-card">
            <div className="inventory-section-heading">
              <div>
                <h2>Spare Parts</h2>
                <p>
                  Overview of available inventory items
                </p>
              </div>
            </div>

            <div className="inventory-table-wrapper">
              {loading ? (
                <p className="inventory-empty">
                  Loading inventory...
                </p>
              ) : (
                <table className="inventory-table">
                  <thead>
                    <tr>
                      <th>Part</th>
                      <th>Category</th>
                      <th>In stock</th>
                      <th>Reorder level</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {parts.map((part) => {
                      const status = getPartStatus(part);

                      return (
                        <tr key={part.id}>
                          <td>{part.name}</td>
                          <td>{part.category}</td>
                          <td>{part.stock}</td>
                          <td>{part.reorderLevel}</td>

                          <td>
                            <span
                              className={`inventory-status ${status
                                .toLowerCase()
                                .replaceAll(" ", "-")}`}
                            >
                              {status}
                            </span>
                          </td>

                          <td>
  <div className="inventory-actions">
    <button
      type="button"
      className="inventory-action-button"
      onClick={() => openStockModal(part)}
    >
      Update Stock
    </button>

    <button
      type="button"
      className="inventory-delete-button"
      onClick={() => handleDeletePart(part)}
    >
      Delete
    </button>
  </div>
</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}

              {!loading && parts.length === 0 && (
                <p className="inventory-empty">
                  No inventory parts have been added yet.
                </p>
              )}
            </div>
          </section>

          {/* Add / Update Part Modal */}
          {showModal && (
            <div
              className="inventory-modal-overlay"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  closeModal();
                }
              }}
            >
              <div
                className="inventory-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="inventory-modal-title"
              >
                <div className="inventory-modal-heading">
                  <div>
                    <h2 id="inventory-modal-title">
                      {selectedPart
                        ? "Update stock"
                        : "Add new part"}
                    </h2>

                    <p>
                      Enter the spare part information.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="inventory-modal-close"
                    onClick={closeModal}
                    aria-label="Close"
                    disabled={saving}
                  >
                    ×
                  </button>
                </div>

                <form onSubmit={handleSubmit}>
                  <label>
                    Part name
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <label>
                    Category
                    <input
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <div className="inventory-form-row">
                    <label>
                      Stock quantity
                      <input
                        type="number"
                        name="stock"
                        min="0"
                        step="1"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                      />
                    </label>

                    <label>
                      Reorder level
                      <input
                        type="number"
                        name="reorderLevel"
                        min="0"
                        step="1"
                        value={formData.reorderLevel}
                        onChange={handleChange}
                        required
                      />
                    </label>
                  </div>

                  <div className="inventory-modal-actions">
                    <button
                      type="button"
                      className="inventory-cancel-button"
                      onClick={closeModal}
                      disabled={saving}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="inventory-add-button"
                      disabled={saving}
                    >
                      {saving
                        ? "Saving..."
                        : selectedPart
                        ? "Save changes"
                        : "Add part"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
    </Layout>
  );
}

export default Inventory;
