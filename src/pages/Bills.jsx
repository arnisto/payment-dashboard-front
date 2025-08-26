import { MdAdd, MdDelete, MdEdit } from "react-icons/md";

import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../api/axios";

export default function Bills() {
  const { t } = useTranslation();
  const [bills, setBills] = useState([]);

  const [selectedBill, setSelectedBill] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [editData, setEditData] = useState({});
  const [newBill, setNewBill] = useState({
    client_name: "",
    client_email: "",
    amount_total: "",
    currency: "USD",
    status: "pending",
  });
  const [isCreating, setIsCreating] = useState(false);

  const openEditModal = (bill) => {
    setSelectedBill(bill);
    setEditData(bill);
    setEditModalOpen(true);
  };

  useEffect(() => {
    api
      .get("/bills")
      .then((res) => setBills(res.data))
      .catch(() => toast.error("Failed to load bills"));
  }, []);

  const updateBill = () => {
    api
      .put(`/bills/${selectedBill.id}`, editData)
      .then((res) => {
        const updated = res.data || { ...selectedBill, ...editData };
        setBills(
          bills.map((b) => (b.id === selectedBill.id ? updated : b))
        );
        toast.success("✅ Bill updated");
        setEditModalOpen(false);
      })
      .catch(() => toast.error("Failed to update bill"));
  };

  const confirmDelete = () => {
    api
      .delete(`/bills/${selectedBill.id}`)
      .then(() => {
        setBills(bills.filter((b) => b.id !== selectedBill.id));
        toast.success("🗑️ Bill deleted");
        setDeleteModalOpen(false);
      })
      .catch(() => toast.error("Failed to delete bill"));
  };

  const getErrorMessage = (error) => {
    if (!error) return "Unexpected error";
    const data = error.response?.data;
    if (typeof data === "string") return data;
    if (data?.message) return data.message;
    return error.message || "Unexpected error";
  };

  const addBill = () => {
    const payload = {
      client_name: newBill.client_name.trim(),
      client_email: newBill.client_email.trim(),
      amount_total: Number(newBill.amount_total),
      currency: newBill.currency,
      status: newBill.status,
    };
    if (!payload.client_name || !payload.client_email || !payload.amount_total) {
      toast.error("Please fill client, email and amount");
      return;
    }
    setIsCreating(true);
    api
      .post("/bills", payload)
      .then((res) => {
        setBills([...bills, res.data]);
        toast.success("📄 Bill created");
        setNewBill({
          client_name: "",
          client_email: "",
          amount_total: "",
          currency: "USD",
          status: "pending",
        });
        setAddModalOpen(false);
      })
      .catch((err) => toast.error(`Failed to create bill: ${getErrorMessage(err)}`))
      .finally(() => setIsCreating(false));
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{t("bills.title", { defaultValue: "Bills" })}</h2>
        <p className="text-gray-600 text-md">
          {t("bills.subtitle", { defaultValue: "Manage all client bills from this dashboard. You can create new invoices, update existing ones, or remove outdated entries." })}
        </p>
      </div>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setAddModalOpen(true)}
          className="bg-blue-100 text-blue-800 px-4 py-2 rounded hover:bg-blue-200 flex items-center gap-2"
        >
          <MdAdd className="text-lg" /> {t("bills.actions.add", { defaultValue: "Add Bill" })}
        </button>
      </div>

      <table className="w-full bg-white rounded shadow-sm border border-gray-200">
        <thead className="bg-gray-50 text-left text-gray-700">
          <tr>
            <th className="p-3">{t("bills.table.billId", { defaultValue: "Bill ID" })}</th>
            <th className="p-3">{t("bills.table.client", { defaultValue: "Client" })}</th>
            <th className="p-3">{t("bills.table.email", { defaultValue: "Email" })}</th>
            <th className="p-3">{t("bills.table.amount", { defaultValue: "Amount" })}</th>
            <th className="p-3">{t("bills.table.currency", { defaultValue: "Currency" })}</th>
            <th className="p-3">{t("bills.table.status", { defaultValue: "Status" })}</th>
            <th className="p-3">{t("bills.table.actions", { defaultValue: "Actions" })}</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) => (
            <tr key={bill.id} className="border-t hover:bg-gray-50">
              <td className="p-3">{bill.id}</td>
              <td className="p-3">{bill.client_name}</td>
              <td className="p-3 text-sm text-gray-600">{bill.client_email}</td>
              <td className="p-3 text-green-700 font-semibold">
                ${bill.amount_total}
              </td>
              <td className="p-3">{bill.currency}</td>
              <td className="p-3 capitalize">{bill.status}</td>
              <td className="p-3 flex gap-3">
                <button
                  onClick={() => openEditModal(bill)}
                  className="text-blue-600 hover:underline flex items-center gap-1"
                  title={t("bills.actions.editTitle", { defaultValue: "Edit bill" })}
                >
                  <MdEdit className="text-lg" /> {t("common.edit", { defaultValue: "Edit" })}
                </button>
                <button
                  onClick={() => {
                    setSelectedBill(bill);
                    setDeleteModalOpen(true);
                  }}
                  className="text-red-600 hover:underline flex items-center gap-1"
                  title={t("bills.actions.deleteTitle", { defaultValue: "Delete bill" })}
                >
                  <MdDelete className="text-lg" /> {t("common.delete", { defaultValue: "Delete" })}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{t("bills.add.title", { defaultValue: "Create New Bill" })}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t("bills.add.subtitle", { defaultValue: "Fill in the client and billing details to generate a new invoice." })}
            </p>
            <input
              type="text"
              placeholder={t("bills.form.clientName", { defaultValue: "Client Name" })}
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={newBill.client_name}
              onChange={(e) =>
                setNewBill({ ...newBill, client_name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder={t("bills.form.clientEmail", { defaultValue: "Client Email" })}
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={newBill.client_email}
              onChange={(e) =>
                setNewBill({ ...newBill, client_email: e.target.value })
              }
            />
            <input
              type="number"
              placeholder={t("bills.form.amount", { defaultValue: "Amount" })}
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={newBill.amount_total}
              onChange={(e) =>
                setNewBill({ ...newBill, amount_total: e.target.value })
              }
            />
            <select
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={newBill.currency}
              onChange={(e) =>
                setNewBill({ ...newBill, currency: e.target.value })
              }
            >
              <option value="USD">{t("currency.USD", { defaultValue: "USD" })}</option>
              <option value="EUR">{t("currency.EUR", { defaultValue: "EUR" })}</option>
              <option value="TND">{t("currency.TND", { defaultValue: "TND" })}</option>
            </select>
            <select
              className="w-full mb-4 p-2 border border-gray-300 rounded"
              value={newBill.status}
              onChange={(e) =>
                setNewBill({ ...newBill, status: e.target.value })
              }
            >
              <option value="pending">{t("bills.status.pending", { defaultValue: "Pending" })}</option>
              <option value="partialy_paid">{t("bills.status.partially_paid", { defaultValue: "Partially Paid" })}</option>
              <option value="paid">{t("bills.status.paid", { defaultValue: "Paid" })}</option>
              <option value="canceled">{t("bills.status.canceled", { defaultValue: "Canceled" })}</option>
            </select>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setAddModalOpen(false)}
                className="px-4 py-2 text-gray-600"
              >
                {t("common.cancel", { defaultValue: "Cancel" })}
              </button>
              <button
                onClick={addBill}
                disabled={
                  isCreating ||
                  !newBill.client_name.trim() ||
                  !newBill.client_email.trim() ||
                  !String(newBill.amount_total).trim()
                }
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCreating ? t("common.creating", { defaultValue: "Creating..." }) : t("common.create", { defaultValue: "Create" })}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{t("bills.edit.title", { defaultValue: "Edit Bill" })}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t("bills.edit.subtitle", { defaultValue: "Update the billing details. Changes will reflect immediately." })}
            </p>
            <input
              type="text"
              placeholder="Client Name"
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={editData.client_name}
              onChange={(e) =>
                setEditData({ ...editData, client_name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Client Email"
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={editData.client_email}
              onChange={(e) =>
                setEditData({ ...editData, client_email: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Amount"
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={editData.amount_total}
              onChange={(e) =>
                setEditData({ ...editData, amount_total: e.target.value })
              }
            />
            <select
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={editData.currency}
              onChange={(e) =>
                setEditData({ ...editData, currency: e.target.value })
              }
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="TND">TND</option>
            </select>
            <select
              className="w-full mb-4 p-2 border border-gray-300 rounded"
              value={editData.status}
              onChange={(e) =>
                setEditData({ ...editData, status: e.target.value })
              }
            >
              <option value="pending">Pending</option>
              <option value="partialy_paid">Partially Paid</option>
              <option value="paid">Paid</option>
              <option value="canceled">Canceled</option>
            </select>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 text-gray-600"
              >
                {t("common.cancel", { defaultValue: "Cancel" })}
              </button>
              <button
                onClick={updateBill}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                {t("common.update", { defaultValue: "Update" })}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{t("bills.delete.title", { defaultValue: "Delete Bill" })}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t("bills.delete.subtitle", { defaultValue: "Are you sure you want to delete this bill? This action cannot be undone and will remove all associated data." })}
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 text-gray-600"
              >
                {t("common.cancel", { defaultValue: "Cancel" })}
              </button>
              <button
                onClick={confirmDelete}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                {t("common.delete", { defaultValue: "Delete" })}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
