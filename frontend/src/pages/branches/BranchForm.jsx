import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  GitBranch,
  Save,
  Loader2,
} from "lucide-react";

import api from "../../services/api";

const BranchForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  const [companies, setCompanies] = useState([]);

  const [formData, setFormData] = useState({
    company: "",
    name: "",
    code: "",
    address: "",
    city: "",
    state: "",
    phone: "",
  });

  const [pageLoading, setPageLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH COMPANIES
  // ==========================================
  const fetchCompanies = async () => {
    const response = await api.get("companies/");
    setCompanies(response.data);
  };

  // ==========================================
  // FETCH BRANCH FOR EDIT
  // ==========================================
  const fetchBranch = async () => {
    if (!id) return;

    const response = await api.get(`branches/${id}/`);

    const branch = response.data;

    setFormData({
      company:
        branch.company?.id ||
        branch.company_id ||
        branch.company ||
        "",
      name: branch.name || "",
      code: branch.code || "",
      address: branch.address || "",
      city: branch.city || "",
      state: branch.state || "",
      phone: branch.phone || "",
    });
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================
  useEffect(() => {
    const loadData = async () => {
      try {
        setPageLoading(true);
        setError("");

        await fetchCompanies();

        if (isEdit) {
          await fetchBranch();
        }
      } catch (error) {
        console.error("Error loading branch:", error);

        setError(
          error.response?.data
            ? JSON.stringify(error.response.data)
            : "Unable to load branch."
        );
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
  };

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
        name: formData.name.trim(),
        code: formData.code.trim().toUpperCase(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        phone: formData.phone.trim(),
      };

      if (!payload.company) {
        setError("Please select a company.");
        setLoading(false);
        return;
      }

      if (isEdit) {
        await api.put(`branches/${id}/`, payload);
      } else {
        await api.post("branches/", payload);
      }

      navigate("/branches");
    } catch (error) {
      console.error("Error saving branch:", error);

      if (error.response?.data) {
        const data = error.response.data;

        if (typeof data === "object") {
          const messages = Object.entries(data)
            .map(([field, message]) => {
              const text = Array.isArray(message)
                ? message.join(", ")
                : message;

              return `${field}: ${text}`;
            })
            .join("\n");

          setError(messages || "Unable to save branch.");
        } else {
          setError(String(data));
        }
      } else {
        setError("Something went wrong.");
      }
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
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">

          <Loader2
            size={32}
            className="mx-auto mb-4 animate-spin text-blue-600"
          />

          <p className="text-sm text-slate-500">
            Loading branch information...
          </p>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      <div className="mx-auto max-w-5xl">

        {/* ==========================================
            HEADER
        ========================================== */}
        <div className="mb-6 flex items-center gap-4">

          <button
            type="button"
            onClick={() => navigate("/branches")}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-100 hover:text-blue-600"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <GitBranch size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {isEdit ? "Edit Branch" : "Create Branch"}
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                {isEdit
                  ? "Update branch information"
                  : "Add a new branch to a company"}
              </p>
            </div>

          </div>

        </div>

        {/* ==========================================
            ERROR
        ========================================== */}
        {error && (
          <div className="mb-5 whitespace-pre-line rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* ==========================================
            FORM CARD
        ========================================== */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* CARD HEADER */}
          <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-5">

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <GitBranch size={22} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Branch Information
              </h2>

              <p className="text-sm text-slate-500">
                Enter the basic details of the branch
              </p>
            </div>

          </div>

          <form onSubmit={handleSubmit}>

            {/* ==========================================
                FORM FIELDS
            ========================================== */}
            <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">

              {/* COMPANY */}
              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Company *
                </label>

                <select
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">
                    Select Company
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

              {/* BRANCH NAME */}
              <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Branch Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Ahmedabad Branch"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* BRANCH CODE */}
              <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Branch Code *
                </label>

                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  required
                  placeholder="AMD001"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm uppercase outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* ADDRESS */}
              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Enter branch address"
                  className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* CITY */}
              <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Ahmedabad"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* STATE */}
              <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  State
                </label>

                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Gujarat"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* PHONE */}
              <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Phone
                </label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

            </div>

            {/* ==========================================
                FOOTER
            ========================================== */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-5 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() => navigate("/branches")}
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    {isEdit ? "Updating..." : "Saving..."}
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    {isEdit ? "Update Branch" : "Save Branch"}
                  </>
                )}
              </button>

            </div>

          </form>

        </div>

      </div>
    </div>
  );
};

export default BranchForm;