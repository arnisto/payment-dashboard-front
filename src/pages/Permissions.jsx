import { MdAdd, MdDelete, MdEdit } from "react-icons/md";

import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../api/axios";

export default function Permissions() {
  const { t } = useTranslation();
  const [permissions, setPermissions] = useState([]);

  const [selectedPermission, setSelectedPermission] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [editData, setEditData] = useState({});
  const [newPermission, setNewPermission] = useState({
    user_id: "",
    section: "users",
    can_read: true,
    can_write: false,
    can_delete: false,
  });

  const openEditModal = (perm) => {
    setSelectedPermission(perm);
    setEditData(perm);
    setEditModalOpen(true);
  };

  useEffect(() => {
    api
      .get("/permissions")
      .then((res) => setPermissions(res.data))
      .catch(() => toast.error("Failed to load permissions"));
  }, []);

  const updatePermission = () => {
    api
      .put(`/permissions/${selectedPermission.id}`, editData)
      .then((res) => {
        const updated = res.data || { ...selectedPermission, ...editData };
        setPermissions(
          permissions.map((p) => (p.id === selectedPermission.id ? updated : p))
        );
        toast.success("✅ Permission updated");
        setEditModalOpen(false);
      })
      .catch(() => toast.error("Failed to update permission"));
  };

  const confirmDelete = () => {
    api
      .delete(`/permissions/${selectedPermission.id}`)
      .then(() => {
        setPermissions(permissions.filter((p) => p.id !== selectedPermission.id));
        toast.success("🗑️ Permission deleted");
        setDeleteModalOpen(false);
      })
      .catch(() => toast.error("Failed to delete permission"));
  };

  const addPermission = () => {
    const payload = {
      user_id: Number(newPermission.user_id),
      section: newPermission.section,
      can_read: Boolean(newPermission.can_read),
      can_write: Boolean(newPermission.can_write),
      can_delete: Boolean(newPermission.can_delete),
    };
    if (!payload.user_id || !payload.section) {
      toast.error("Please provide user and section");
      return;
    }
    api
      .post("/permissions", payload)
      .then((res) => {
        setPermissions([...permissions, res.data]);
        toast.success("🔐 Permission added");
        setNewPermission({
          user_id: "",
          section: "users",
          can_read: true,
          can_write: false,
          can_delete: false,
        });
        setAddModalOpen(false);
      })
      .catch(() => toast.error("Failed to add permission"));
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{t("permissions.title", { defaultValue: "Permissions" })}</h2>
        <p className="text-gray-600 text-md">
          {t("permissions.subtitle", { defaultValue: "Assign granular access rights to users across different sections of the platform. You can control who can read, write, or delete data in each module." })}
        </p>
      </div>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setAddModalOpen(true)}
          className="bg-blue-100 text-blue-800 px-4 py-2 rounded hover:bg-blue-200 flex items-center gap-2"
        >
          <MdAdd className="text-lg" /> {t("permissions.actions.add", { defaultValue: "Add Permission" })}
        </button>
      </div>

      <table className="w-full bg-white rounded shadow-sm border border-gray-200">
        <thead className="bg-gray-50 text-left text-gray-700">
          <tr>
            <th className="p-3">{t("permissions.table.userId", { defaultValue: "User ID" })}</th>
            <th className="p-3">{t("permissions.table.section", { defaultValue: "Section" })}</th>
            <th className="p-3">{t("permissions.table.read", { defaultValue: "Read" })}</th>
            <th className="p-3">{t("permissions.table.write", { defaultValue: "Write" })}</th>
            <th className="p-3">{t("permissions.table.delete", { defaultValue: "Delete" })}</th>
            <th className="p-3">{t("permissions.table.actions", { defaultValue: "Actions" })}</th>
          </tr>
        </thead>
        <tbody>
          {permissions.map((perm) => (
            <tr key={perm.id} className="border-t hover:bg-gray-50">
              <td className="p-3">{perm.user_id}</td>
              <td className="p-3 capitalize">{perm.section}</td>
              <td className="p-3">{perm.can_read ? "✅" : "❌"}</td>
              <td className="p-3">{perm.can_write ? "✅" : "❌"}</td>
              <td className="p-3">{perm.can_delete ? "✅" : "❌"}</td>
              <td className="p-3 flex gap-3">
                <button
                  onClick={() => openEditModal(perm)}
                  className="text-blue-600 hover:underline flex items-center gap-1"
                  title={t("permissions.actions.editTitle", { defaultValue: "Edit permission" })}
                >
                  <MdEdit className="text-lg" /> {t("common.edit", { defaultValue: "Edit" })}
                </button>
                <button
                  onClick={() => {
                    setSelectedPermission(perm);
                    setDeleteModalOpen(true);
                  }}
                  className="text-red-600 hover:underline flex items-center gap-1"
                  title={t("permissions.actions.deleteTitle", { defaultValue: "Delete permission" })}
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
        <PermissionModal
          title={t("permissions.add.title", { defaultValue: "Add Permission" })}
          data={newPermission}
          setData={setNewPermission}
          onCancel={() => setAddModalOpen(false)}
          onSubmit={addPermission}
        />
      )}

      {/* Edit Modal */}
      {editModalOpen && (
        <PermissionModal
          title={t("permissions.edit.title", { defaultValue: "Edit Permission" })}
          data={editData}
          setData={setEditData}
          onCancel={() => setEditModalOpen(false)}
          onSubmit={updatePermission}
        />
      )}

      {/* Delete Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Delete Permission
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Are you sure you want to delete this permission? This action
              cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// 🔧 Reusable Modal Component
function PermissionModal({ title, data, setData, onCancel, onSubmit }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500 mb-4">
          Select the section and access levels for this user.
        </p>
        <input
          type="number"
          placeholder="User ID"
          className="w-full mb-3 p-2 border border-gray-300 rounded"
          value={data.user_id}
          onChange={(e) => setData({ ...data, user_id: e.target.value })}
        />
        <select
          className="w-full mb-3 p-2 border border-gray-300 rounded"
          value={data.section}
          onChange={(e) => setData({ ...data, section: e.target.value })}
        >
          <option value="users">Users</option>
          <option value="bills">Bills</option>
          <option value="payments">Payments</option>
          <option value="permissions">Permissions</option>
          <option value="logs">Audit Logs</option>
        </select>
        <div className="flex justify-between mb-4">
          {["can_read", "can_write", "can_delete"].map((perm) => (
            <label
              key={perm}
              className="flex items-center gap-2 text-sm text-gray-700"
            >
              <input
                type="checkbox"
                checked={data[perm]}
                onChange={(e) => setData({ ...data, [perm]: e.target.checked })}
              />
              {perm.replace("can_", "").replace("_", " ").toUpperCase()}
            </label>
          ))}
        </div>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 text-gray-600">
            Cancel
          </button>
          <button
            onClick={onSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
