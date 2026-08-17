import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  GitBranch,
  Plus,
  Pencil,
  Trash2,
  Layers3,
  FileText,
} from "lucide-react";

import api from "../../services/api";

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH DEPARTMENTS
  // ==========================================
  const fetchDepartments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("departments/");

      setDepartments(response.data);
    } catch (error) {
      console.error("Error fetching departments:", error);

      setError("Unable to load departments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  // ==========================================
  // DELETE DEPARTMENT
  // ==========================================
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`departments/${id}/`);

      setDepartments((prev) =>
        prev.filter((department) => department.id !== id)
      );
    } catch (error) {
      console.error("Error deleting department:", error);

      alert("Unable to delete department.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">

        {/* ==========================================
            HEADER
        ========================================== */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <Layers3 size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Departments
              </h1>

              <p className="text-sm text-slate-500">
                Manage company departments
              </p>
            </div>

          </div>

          {/* ADD DEPARTMENT */}
          <Link
            to="/departments/create"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Department
          </Link>

        </div>

        {/* ==========================================
            ERROR
        ========================================== */}
        {error && (
          <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">

            <span>{error}</span>

            <button
              type="button"
              onClick={fetchDepartments}
              className="font-medium underline hover:no-underline"
            >
              Retry
            </button>

          </div>
        )}

        {/* ==========================================
            LOADING
        ========================================== */}
        {loading ? (

          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"></div>

            <p className="text-sm text-slate-500">
              Loading departments...
            </p>

          </div>

        ) : departments.length === 0 ? (

          /* ==========================================
              EMPTY STATE
          ========================================== */
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <Layers3 size={26} />
            </div>

            <h2 className="text-lg font-semibold text-slate-900">
              No departments found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Start by creating your first department.
            </p>

            <Link
              to="/departments/create"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Create Department
            </Link>

          </div>

        ) : (

          /* ==========================================
              DEPARTMENT GRID
          ========================================== */
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            {departments.map((department) => (

              <div
                key={department.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >

                {/* ======================================
                    HEADER
                ====================================== */}
                <div className="flex items-start justify-between">

                  <div className="flex min-w-0 items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Layers3 size={21} />
                    </div>

                    <div className="min-w-0">

                      <h2 className="truncate font-semibold text-slate-900">
                        {department.name}
                      </h2>

                      <p className="text-xs text-slate-400">
                        Code: {department.code}
                      </p>

                    </div>

                  </div>

                  {/* ====================================
                      ACTIONS
                  ==================================== */}
                  <div className="ml-3 flex shrink-0 gap-1">

                    {/* EDIT */}
                    <Link
                      to={`/departments/${department.id}/edit`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
                      title="Edit Department"
                    >
                      <Pencil size={17} />
                    </Link>

                    {/* DELETE */}
                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(department.id)
                      }
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      title="Delete Department"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </div>

                {/* ======================================
                    DETAILS
                ====================================== */}
                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                  {/* COMPANY */}
                  <div className="flex items-center gap-3 text-sm text-slate-600">

                    <Building2
                      size={16}
                      className="shrink-0 text-slate-400"
                    />

                    <span className="truncate">
                      {department.company_name || "No company"}
                    </span>

                  </div>

                  {/* BRANCH */}
                  {department.branch_name && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <GitBranch
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span className="truncate">
                        {department.branch_name}
                      </span>

                    </div>
                  )}

                  {/* DESCRIPTION */}
                  {department.description && (
                    <div className="flex items-start gap-3 text-sm text-slate-500">

                      <FileText
                        size={16}
                        className="mt-0.5 shrink-0 text-slate-400"
                      />

                      <p className="line-clamp-2">
                        {department.description}
                      </p>

                    </div>
                  )}

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  );
};

export default DepartmentList;