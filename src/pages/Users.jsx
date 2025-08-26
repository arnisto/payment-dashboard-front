import { FaKey, FaPlus, FaTrash } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import api from "../api/axios";
import toast from "react-hot-toast";

export default function Users() {
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  const [newUser, setNewUser] = useState({
    email: "",
    password: "",
    role: "user",
  });
  const [newPassword, setNewPassword] = useState("");
  const updatePassword = (id) => {
    if (!newPassword) {
      toast.error("Please enter a new password");
      return;
    }
    updateUser(id, { password: newPassword });
    setNewPassword("");
    setShowPasswordModal(null);
  };

  useEffect(() => {
    api
      .get("/users")
      .then((res) => setUsers(res.data))
      .catch(() => toast.error("Failed to load users"));
  }, []);

  const addUser = (newUser) => {
    api
      .post("/users", newUser)
      .then((res) => {
        setUsers((prev) => [...prev, res.data]);
        toast.success("User added");
      })
      .catch((error) => {
        console.log(error);
        toast.error("Failed to add user");
      });
  };

  const updateUser = (id, updatedData) => {
    api
      .put(`/users/${id}`, updatedData)
      .then((res) => {
        setUsers((prev) => prev.map((u) => (u.id === id ? res.data : u)));
        toast.success("User updated");
      })
      .catch(() => toast.error("Failed to update user"));
  };

  const deleteUser = (id) => {
    api
      .delete(`/users/${id}`)
      .then(() => {
        setUsers((prev) => prev.filter((u) => u.id !== id));
        toast.success("User deleted");
      })
      .catch(() => toast.error("Failed to delete user"));
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{t("users.title", { defaultValue: "Manage Users" })}</h2>
        <p className="text-gray-600 text-md">
          {t("users.subtitle", {
            defaultValue:
              "This section allows you to create new users, assign roles, update passwords, and remove accounts. Superadmins have full access to all user operations.",
          })}
        </p>
      </div>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-100 text-blue-800 px-4 py-2 rounded hover:bg-blue-200 flex items-center gap-2"
        >
          <FaPlus /> {t("users.actions.addNew", { defaultValue: "Add New User" })}
        </button>
      </div>

      <table className="w-full bg-white rounded shadow-sm border border-gray-200">
        <thead className="bg-gray-50 text-left text-gray-700">
          <tr>
            <th className="p-3">{t("users.table.userId", { defaultValue: "User ID" })}</th>
            <th className="p-3">{t("users.table.email", { defaultValue: "Email" })}</th>
            <th className="p-3">{t("users.table.role", { defaultValue: "Role" })}</th>
            <th className="p-3">{t("users.table.actions", { defaultValue: "Actions" })}</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td className="p-4 text-center text-gray-500" colSpan={4}>
                {t("users.empty", { defaultValue: 'No users found. Click "Add New User" to create one.' })}
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{user.id ?? "-"}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3 capitalize">
                  <select
                    className="border border-gray-300 rounded p-1 capitalize"
                    value={user.role}
                    onChange={(e) => updateUser(user.id, { role: e.target.value })}
                  >
                    <option value="user">{t("roles.user", { defaultValue: "User" })}</option>
                    <option value="superadmin">{t("roles.superadmin", { defaultValue: "Superadmin" })}</option>
                  </select>
                </td>
                <td className="p-3 flex gap-3">
                  <button
                    onClick={() => setShowPasswordModal(user.id)}
                    className="text-yellow-700 hover:underline flex items-center gap-1"
                    title={t("users.actions.changePasswordTitle", { defaultValue: "Change this user's password" })}
                  >
                    <FaKey /> {t("users.actions.updatePassword", { defaultValue: "Update Password" })}
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(user.id)}
                    className="text-red-600 hover:underline flex items-center gap-1"
                    title={t("users.actions.deleteTitle", { defaultValue: "Remove this user permanently" })}
                  >
                    <FaTrash /> {t("common.delete", { defaultValue: "Delete" })}
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{t("users.add.title", { defaultValue: "Create New User" })}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t("users.add.subtitle", { defaultValue: "Fill in the details below to add a new user to the system." })}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addUser(newUser);
              }}
            >
              <input
                type="email"
                placeholder={t("users.form.emailPlaceholder", { defaultValue: "Email address" })}
                className="w-full mb-3 p-2 border border-gray-300 rounded"
                autoComplete="email"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser({ ...newUser, email: e.target.value })
                }
              />
              <input
                type="password"
                placeholder={t("users.form.tempPasswordPlaceholder", { defaultValue: "Temporary password" })}
                className="w-full mb-3 p-2 border border-gray-300 rounded"
                autoComplete="new-password"
                value={newUser.password}
                onChange={(e) =>
                  setNewUser({ ...newUser, password: e.target.value })
                }
              />
              <select
                className="w-full mb-4 p-2 border border-gray-300 rounded"
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              >
                <option value="user">{t("roles.user", { defaultValue: "User" })}</option>
                <option value="superadmin">{t("roles.superadmin", { defaultValue: "Superadmin" })}</option>
              </select>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-gray-600"
                >
                  {t("common.cancel", { defaultValue: "Cancel" })}
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  {t("users.actions.add", { defaultValue: "Add User" })}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{t("users.password.title", { defaultValue: "Update Password" })}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t("users.password.subtitle", { defaultValue: "Enter a new password for this user. This will override their current credentials." })}
            </p>
            <input
              type="password"
              placeholder={t("users.password.placeholder", { defaultValue: "New password" })}
              className="w-full mb-4 p-2 border border-gray-300 rounded"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowPasswordModal(null)}
                className="px-4 py-2 text-gray-600"
              >
                {t("common.cancel", { defaultValue: "Cancel" })}
              </button>
              <button
                onClick={() => updatePassword(showPasswordModal)}
                className="bg-yellow-600 text-white px-4 py-2 rounded"
              >
                {t("common.update", { defaultValue: "Update" })}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{t("users.delete.title", { defaultValue: "Confirm Deletion" })}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t("users.delete.subtitle", { defaultValue: "This action will permanently remove the user from the system. Proceed with caution." })}
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(null)}
                className="px-4 py-2 text-gray-600"
              >
                {t("common.cancel", { defaultValue: "Cancel" })}
              </button>
              <button
                onClick={() => deleteUser(showDeleteModal)}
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
