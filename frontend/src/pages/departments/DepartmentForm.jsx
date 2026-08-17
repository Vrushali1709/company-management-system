import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  GitBranch,
  Briefcase,
  Save,
} from "lucide-react";

import api from "../../services/api";

const DepartmentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  const [companies, setCompanies] = useState([]);
  const [branches, setBranches] = useState([]);

  const [formData, setFormData] = useState({
    company: "",
    branch: "",
    name: "",
    code: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH COMPANIES
  // ==========================================
  const fetchCompanies = async () => {
    try {
      const response = await api.get("companies/");
      setCompanies(response.data);
    } catch (error) {
      console.error(error);
      setError("Unable to load companies.");
    }
  };

  // ==========================================
  // FETCH BRANCHES
  // ==========================================
  const fetchBranches = async () => {
    try {
      const response = await api.get("branches/");
      setBranches(response.data);
    } catch (error) {
      console.error(error);
      setError("Unable to load branches.");
    }
  };

  // ==========================================
  // FETCH DEPARTMENT FOR EDIT
  // ==========================================
  const fetchDepartment = async () => {
    try {
      const response = await api.get(`departments/${id}/`);

      const department = response.data;

      setFormData({
        company:
          department.company?.id ||
          department.company_id ||
          department.company ||
          "",

        branch:
          department.branch?.id ||
          department.branch_id ||
          department.branch ||
          "",

        name: department.name || "",
        code: department.code || "",
        description: department.description || "",
      });
    } catch (error) {
      console.error(error);
      setError("Unable to load department.");
    }
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================
  useEffect(() => {
    const loadData = async () => {
      setPageLoading(true);
      setError("");

      try {
        await Promise.all([
          fetchCompanies(),
          fetchBranches(),
        ]);

        if (isEdit) {
          await fetchDepartment();
        }
      } finally {
        setPageLoading(false);
      }
    };

    loadData();
  }, [id]);

  // ==========================================
  // HANDLE CHANGE
  // ==========================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Company change -> reset branch
    if (name === "company") {
      setFormData((prev) => ({
        ...prev,
        company: value,
        branch: "",
      }));
    }
  };

  // ==========================================
  // FILTER BRANCHES BY COMPANY
  // ==========================================
  const filteredBranches = branches.filter((branch) => {
    const branchCompanyId =
      branch.company?.id ||
      branch.company_id ||
      branch.company;

    return (
      String(branchCompanyId) ===
      String(formData.company)
    );
  });

  // ==========================================
  // SUBMIT
  // ==========================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const payload = {
        company: Number(formData.company),

        branch: formData.branch
          ? Number(formData.branch)
          : null,

        name: formData.name,
        code: formData.code,
        description: formData.description,
      };

      if (isEdit) {
        await api.put(`departments/${id}/`, payload);
      } else {
        await api.post("departments/", payload);
      }

      navigate("/departments");
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data
          ? JSON.stringify(error.response.data)
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // PAGE LOADING
  // ==========================================
  if (pageLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm text-slate-500">
            Loading department form...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-50 p-6">

      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-6 flex items-center gap-4">

          <button
            type="button"
            onClick={() => navigate("/departments")}
            className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:bg-slate-100"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
              <Briefcase size={23} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {isEdit
                  ? "Edit Department"
                  : "Create Department"}
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                {isEdit
                  ? "Update department information"
                  : "Add a new department"}
              </p>
            </div>

          </div>

        </div>

        {/* MAIN CARD */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* CARD HEADER */}
          <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-5">

            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <Briefcase size={22} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Department Information
              </h2>

              <p className="text-sm text-slate-500">
                Enter the department details
              </p>
            </div>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">

              {/* COMPANY */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Company *
                </label>

                <div className="relative">
                  <Building2
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">
                      Select company
                    </option>

                    {companies.map((company) => (
                      <option
                        key={company.id}
                        value={company.id}
                      >
                        {company.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* BRANCH */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Branch
                </label>

                <div className="relative">
                  <GitBranch
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    disabled={!formData.company}
                    className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
                  >
                    <option value="">
                      {!formData.company
                        ? "Select company first"
                        : filteredBranches.length === 0
                        ? "No branches found"
                        : "Select branch"}
                    </option>

                    {filteredBranches.map((branch) => (
                      <option
                        key={branch.id}
                        value={branch.id}
                      >
                        {branch.name}
                        {branch.code
                          ? ` (${branch.code})`
                          : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* DEPARTMENT NAME */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Department Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Human Resources"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* DEPARTMENT CODE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Department Code *
                </label>

                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  required
                  placeholder="HR001"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm uppercase outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* DESCRIPTION */}
              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter department description"
                  className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

            </div>

            {/* ERROR */}
            {error && (
              <div className="mx-6 mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* FOOTER */}
            <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-5">

              <button
                type="button"
                onClick={() => navigate("/departments")}
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={18} />

                {loading
                  ? "Saving..."
                  : isEdit
                  ? "Update Department"
                  : "Save Department"}
              </button>

            </div>

          </form>

        </div>

      </div>
    </div>
  );
};

export default DepartmentForm;