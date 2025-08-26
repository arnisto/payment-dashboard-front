import { MdSearch } from "react-icons/md";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../api/axios";

export default function Logs() {
  const { t } = useTranslation();
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [filter, setFilter] = useState({ entity_type: "", user_id: "" });

  const fetchLogs = (params = {}) => {
    setIsLoading(true);
    setLoadError(null);
    const query = {};
    if (params.entity_type) query.entity_type = params.entity_type;
    if (params.user_id) query.user_id = Number(params.user_id);
    api
      .get("/audit-logs", { params: query })
      .then((res) => setLogs(res.data))
      .catch(() => setLoadError("Failed to load logs"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const applyFilter = () => {
    fetchLogs(filter);
    toast.success("🔍 Filter applied");
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{t("logs.title", { defaultValue: "Audit Logs" })}</h2>
        <p className="text-gray-600 text-md">{t("logs.subtitle", { defaultValue: "Every action taken on the platform — from bill creation to permission updates — is logged here for transparency and accountability." })}</p>
      </div>

      {/* Filter Section */}
      <div className="bg-gray-50 p-4 rounded mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex gap-4 w-full md:w-auto">
          <select
            className="p-2 border border-gray-300 rounded w-full"
            value={filter.entity_type}
            onChange={(e) =>
              setFilter({ ...filter, entity_type: e.target.value })
            }
          >
            <option value="">{t("logs.filters.all", { defaultValue: "All Entities" })}</option>
            <option value="bill">{t("entities.bill", { defaultValue: "Bill" })}</option>
            <option value="payment">{t("entities.payment", { defaultValue: "Payment" })}</option>
            <option value="permission">{t("entities.permission", { defaultValue: "Permission" })}</option>
            <option value="user">{t("entities.user", { defaultValue: "User" })}</option>
          </select>
          <input
            type="number"
            placeholder={t("logs.filters.userId", { defaultValue: "User ID" })}
            className="p-2 border border-gray-300 rounded w-full"
            value={filter.user_id}
            onChange={(e) => setFilter({ ...filter, user_id: e.target.value })}
          />
        </div>
        <button
          onClick={applyFilter}
          className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <MdSearch /> {t("logs.filters.apply", { defaultValue: "Apply Filter" })}
        </button>
      </div>

      {/* Logs Table */}
      <table className="w-full bg-white rounded shadow-sm border border-gray-200">
        <thead className="bg-gray-100 text-left text-gray-700">
          <tr>
            <th className="p-3">{t("logs.table.entity", { defaultValue: "Entity" })}</th>
            <th className="p-3">{t("logs.table.entityId", { defaultValue: "Entity ID" })}</th>
            <th className="p-3">{t("logs.table.action", { defaultValue: "Action" })}</th>
            <th className="p-3">{t("logs.table.userId", { defaultValue: "User ID" })}</th>
            <th className="p-3">{t("logs.table.timestamp", { defaultValue: "Timestamp" })}</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="5" className="p-6 text-center text-gray-500">
                {t("logs.loading", { defaultValue: "Loading logs..." })}
              </td>
            </tr>
          ) : loadError ? (
            <tr>
              <td colSpan="5" className="p-6 text-center text-red-600">
                {t("logs.error", { defaultValue: "Failed to load logs" })}
              </td>
            </tr>
          ) : logs.length > 0 ? (
            logs.map((log) => (
              <tr key={log.id} className="border-t hover:bg-gray-50">
                <td className="p-3 capitalize">{log.entity_type}</td>
                <td className="p-3">{log.entity_id}</td>
                <td className="p-3 font-semibold text-blue-700">
                  {log.action}
                </td>
                <td className="p-3">{log.user_id}</td>
                <td className="p-3 text-sm text-gray-500">
                  {new Date(log.timestamp).toLocaleString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="p-6 text-center text-gray-500">
                No logs match the current filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
