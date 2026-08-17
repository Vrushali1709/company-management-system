import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Building2, Save } from "lucide-react";
import api from "../../services/api";

const CompanyForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "India",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH COMPANY DATA FOR EDIT
  // ==========================================
  useEffect(() => {
    if (!id) return;

    const fetchCompany = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`companies/${id}/`);

        setFormData({
          name: response.data.name || "",
          email: response.data.email || "",
          phone: response.data.phone || "",
          address: response.data.address || "",
          city: response.data.city || "",
          state: response.data.state || "",
          country: response.data.country || "India",
        });
      } catch (error) {
        console.error("Error fetching company:", error);

        setError(
          error.response?.data
            ? JSON.stringify(error.response.data)
            : "Unable to load company."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [id]);

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // HANDLE SUBMIT
  // ==========================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (isEdit) {
        // UPDATE COMPANY
        await api.put(`companies/${id}/`, formData);
      } else {
        // CREATE COMPANY
        await api.post("companies/", formData);
      }

      // Go back to company list
      navigate("/companies");
    } catch (error) {
      console.error("Error saving company:", error);

      setError(
        error.response?.data
          ? JSON.stringify(error.response.data)
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-5xl">

        {/* ==========================================
            HEADER
        ========================================== */}
        <div className="mb-6 flex items-center justify-between">

          <div className="flex items-center gap-4">

            {/* Back Button */}
            <button
              type="button"
              onClick={() => navigate("/companies")}
              className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:bg-slate-100"
            >
              <ArrowLeft size={20} />
            </button>

            {/* Title */}
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {isEdit ? "Edit Company" : "Create Company"}
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                {isEdit
                  ? "Update company information"
                  : "Add a new company to the system"}
              </p>
            </div>

          </div>

        </div>

        {/* ==========================================
            FORM CARD
        ========================================== */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* ==========================================
              CARD HEADER
          ========================================== */}
          <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-5">

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Building2 size={22} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Company Information
              </h2>

              <p className="text-sm text-slate-500">
                Enter the basic details of the company
              </p>
            </div>

          </div>

          {/* ==========================================
              FORM
          ========================================== */}
          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">

              {/* ======================================
                  COMPANY NAME
              ====================================== */}
              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Company Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter company name"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* ======================================
                  EMAIL
              ====================================== */}
              <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="company@example.com"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* ======================================
                  PHONE
              ====================================== */}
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

              {/* ======================================
                  ADDRESS
              ====================================== */}
              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter company address"
                  className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* ======================================
                  CITY
              ====================================== */}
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

              {/* ======================================
                  STATE
              ====================================== */}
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

              {/* ======================================
                  COUNTRY
              ====================================== */}
              <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Country
                </label>

                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="India"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

              </div>

            </div>

            {/* ==========================================
                ERROR MESSAGE
            ========================================== */}
            {error && (
              <div className="mx-6 mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* ==========================================
                FOOTER BUTTONS
            ========================================== */}
            <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-5">

              {/* CANCEL */}
              <button
                type="button"
                onClick={() => navigate("/companies")}
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              {/* SAVE / UPDATE */}
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={18} />

                {loading
                  ? "Saving..."
                  : isEdit
                  ? "Update Company"
                  : "Save Company"}
              </button>

            </div>

          </form>

        </div>

      </div>
    </div>
  );
};

export default CompanyForm;