import { MdDelete, MdEdit } from "react-icons/md";

import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../api/axios";

export default function Payments() {
  const { t } = useTranslation();
  const [payments, setPayments] = useState([]);

  const [selectedPayment, setSelectedPayment] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editData, setEditData] = useState({
    amount: "",
    method: "",
    payment_date: "",
  });
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newPayment, setNewPayment] = useState({
    bill_id: "",
    amount: "",
    method: "CB",
    payment_date: "",
  });

  const openEditModal = (payment) => {
    setSelectedPayment(payment);
    setEditData(payment);
    setEditModalOpen(true);
  };

  useEffect(() => {
    api
      .get("/payments")
      .then((res) => setPayments(res.data))
      .catch(() => toast.error("Failed to load payments"));
  }, []);

  const updatePayment = () => {
    api
      .put(`/payments/${selectedPayment.id}`, editData)
      .then((res) => {
        const updated = res.data || { ...selectedPayment, ...editData };
        setPayments(
          payments.map((p) => (p.id === selectedPayment.id ? updated : p))
        );
        toast.success("✅ Payment updated successfully");
        setEditModalOpen(false);
      })
      .catch(() => toast.error("Failed to update payment"));
  };

  const confirmDelete = () => {
    api
      .delete(`/payments/${selectedPayment.id}`)
      .then(() => {
        setPayments(payments.filter((p) => p.id !== selectedPayment.id));
        toast.success("🗑️ Payment deleted");
        setDeleteModalOpen(false);
      })
      .catch(() => toast.error("Failed to delete payment"));
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{t("payments.title", { defaultValue: "Payments" })}</h2>
        <p className="text-gray-600 text-md">
          {t("payments.subtitle", { defaultValue: "This section shows all payments linked to bills. You can update payment details or remove entries. All changes are tracked for transparency." })}
        </p>
      </div>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setAddModalOpen(true)}
          className="bg-green-100 text-green-800 px-4 py-2 rounded hover:bg-green-200 flex items-center gap-2"
        >
          <MdEdit className="text-lg" /> {t("payments.actions.add", { defaultValue: "Add Payment" })}
        </button>
      </div>

      <table className="w-full bg-white rounded shadow-sm border border-gray-200">
        <thead className="bg-gray-50 text-left text-gray-700">
          <tr>
            <th className="p-3">{t("payments.table.billId", { defaultValue: "Bill ID" })}</th>
            <th className="p-3">{t("payments.table.amount", { defaultValue: "Amount" })}</th>
            <th className="p-3">{t("payments.table.method", { defaultValue: "Method" })}</th>
            <th className="p-3">{t("payments.table.date", { defaultValue: "Date" })}</th>
            <th className="p-3">{t("payments.table.actions", { defaultValue: "Actions" })}</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => (
            <tr key={payment.id} className="border-t hover:bg-gray-50">
              <td className="p-3">{payment.bill_id}</td>
              <td className="p-3 text-green-700 font-semibold">
                ${payment.amount}
              </td>
              <td className="p-3 capitalize">{payment.method}</td>
              <td className="p-3">{payment.payment_date}</td>
              <td className="p-3 flex gap-3">
                <button
                  onClick={() => openEditModal(payment)}
                  className="text-blue-600 hover:underline flex items-center gap-1"
                  title={t("payments.actions.editTitle", { defaultValue: "Edit payment" })}
                >
                  <MdEdit className="text-lg" /> {t("common.edit", { defaultValue: "Edit" })}
                </button>
                <button
                  onClick={() => {
                    setSelectedPayment(payment);
                    setDeleteModalOpen(true);
                  }}
                  className="text-red-600 hover:underline flex items-center gap-1"
                  title={t("payments.actions.deleteTitle", { defaultValue: "Delete payment" })}
                >
                  <MdDelete className="text-lg" /> {t("common.delete", { defaultValue: "Delete" })}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{t("payments.edit.title", { defaultValue: "Edit Payment" })}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t("payments.edit.subtitle", { defaultValue: "Update the payment amount, method, or date. Changes will reflect immediately." })}
            </p>
            <input
              type="number"
              placeholder={t("payments.form.amount", { defaultValue: "Amount" })}
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={editData.amount}
              onChange={(e) =>
                setEditData({ ...editData, amount: e.target.value })
              }
            />
            <select
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={editData.method}
              onChange={(e) =>
                setEditData({ ...editData, method: e.target.value })
              }
            >
              <option value="CB">CB</option>
              <option value="virement">{t("payments.methods.virement", { defaultValue: "Virement" })}</option>
              <option value="cash">{t("payments.methods.cash", { defaultValue: "Cash" })}</option>
            </select>
            <input
              type="date"
              className="w-full mb-4 p-2 border border-gray-300 rounded"
              value={editData.payment_date}
              onChange={(e) =>
                setEditData({ ...editData, payment_date: e.target.value })
              }
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 text-gray-600"
              >
                {t("common.cancel", { defaultValue: "Cancel" })}
              </button>
              <button
                onClick={updatePayment}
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
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{t("payments.delete.title", { defaultValue: "Delete Payment" })}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t("payments.delete.subtitle", { defaultValue: "Are you sure you want to delete this payment? This action cannot be undone." })}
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

      {addModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{t("payments.add.title", { defaultValue: "Add New Payment" })}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t("payments.add.subtitle", { defaultValue: "Fill in the details to record a new payment linked to a bill." })}
            </p>

            <input
              type="number"
              placeholder={t("payments.form.billId", { defaultValue: "Bill ID" })}
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={newPayment.bill_id}
              onChange={(e) =>
                setNewPayment({ ...newPayment, bill_id: e.target.value })
              }
            />
            <input
              type="number"
              placeholder={t("payments.form.amount", { defaultValue: "Amount" })}
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={newPayment.amount}
              onChange={(e) =>
                setNewPayment({ ...newPayment, amount: e.target.value })
              }
            />
            <select
              className="w-full mb-3 p-2 border border-gray-300 rounded"
              value={newPayment.method}
              onChange={(e) =>
                setNewPayment({ ...newPayment, method: e.target.value })
              }
            >
              <option value="CB">CB</option>
              <option value="virement">{t("payments.methods.virement", { defaultValue: "Virement" })}</option>
              <option value="cash">{t("payments.methods.cash", { defaultValue: "Cash" })}</option>
            </select>
            <input
              type="date"
              className="w-full mb-4 p-2 border border-gray-300 rounded"
              value={newPayment.payment_date}
              onChange={(e) =>
                setNewPayment({ ...newPayment, payment_date: e.target.value })
              }
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setAddModalOpen(false)}
                className="px-4 py-2 text-gray-600"
              >
                {t("common.cancel", { defaultValue: "Cancel" })}
              </button>
              <button
                onClick={() => {
                  api
                    .post("/payments", newPayment)
                    .then((res) => {
                      setPayments([...payments, res.data]);
                      toast.success("✅ Payment added");
                      setNewPayment({
                        bill_id: "",
                        amount: "",
                        method: "CB",
                        payment_date: "",
                      });
                      setAddModalOpen(false);
                    })
                    .catch(() => toast.error("Failed to add payment"));
                }}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                {t("common.add", { defaultValue: "Add" })}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
