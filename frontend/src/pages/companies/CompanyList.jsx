// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Building2,
//   Plus,
//   Pencil,
//   Trash2,
//   MapPin,
//   Mail,
//   Phone,
// } from "lucide-react";

// import api from "../../services/api";

// const CompanyList = () => {
//   const [companies, setCompanies] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // ==========================================
//   // FETCH COMPANIES
//   // ==========================================
//   const fetchCompanies = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await api.get("companies/");

//       setCompanies(response.data);
//     } catch (error) {
//       console.error("Error fetching companies:", error);
//       setError("Unable to load companies.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ==========================================
//   // LOAD COMPANIES
//   // ==========================================
//   useEffect(() => {
//     fetchCompanies();
//   }, []);

//   // ==========================================
//   // DELETE COMPANY
//   // ==========================================
//   const handleDelete = async (id) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this company?"
//     );

//     if (!confirmed) return;

//     try {
//       await api.delete(`companies/${id}/`);

//       setCompanies((prev) =>
//         prev.filter((company) => company.id !== id)
//       );

//       alert("Company deleted successfully.");
//     } catch (error) {
//       console.error("Error deleting company:", error);

//       alert("Unable to delete company.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 p-6">
//       <div className="mx-auto max-w-7xl">

//         {/* ==========================================
//             HEADER
//         ========================================== */}
//         <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

//           {/* LEFT */}
//           <div className="flex items-center gap-3">

//             <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
//               <Building2 size={24} />
//             </div>

//             <div>
//               <h1 className="text-2xl font-bold text-slate-900">
//                 Companies
//               </h1>

//               <p className="text-sm text-slate-500">
//                 Manage your companies
//               </p>
//             </div>

//           </div>

//           {/* ADD COMPANY */}
//           <Link
//             to="/companies/create"
//             className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
//           >
//             <Plus size={18} />
//             Add Company
//           </Link>

//         </div>

//         {/* ==========================================
//             ERROR
//         ========================================== */}
//         {error && (
//           <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">

//             <span>{error}</span>

//             <button
//               onClick={fetchCompanies}
//               className="font-medium underline hover:no-underline"
//             >
//               Retry
//             </button>

//           </div>
//         )}

//         {/* ==========================================
//             LOADING
//         ========================================== */}
//         {loading ? (

//           <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

//             <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"></div>

//             <p className="text-sm text-slate-500">
//               Loading companies...
//             </p>

//           </div>

//         ) : companies.length === 0 ? (

//           /* ==========================================
//               EMPTY STATE
//           ========================================== */
//           <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">

//             <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
//               <Building2 size={26} />
//             </div>

//             <h2 className="text-lg font-semibold text-slate-900">
//               No companies found
//             </h2>

//             <p className="mt-1 text-sm text-slate-500">
//               Start by creating your first company.
//             </p>

//             <Link
//               to="/companies/create"
//               className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
//             >
//               <Plus size={18} />
//               Create Company
//             </Link>

//           </div>

//         ) : (

//           /* ==========================================
//               COMPANY GRID
//           ========================================== */
//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

//             {companies.map((company) => (

//               <div
//                 key={company.id}
//                 className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
//               >

//                 {/* ======================================
//                     COMPANY HEADER
//                 ====================================== */}
//                 <div className="flex items-start justify-between">

//                   {/* COMPANY INFO */}
//                   <div className="flex min-w-0 items-center gap-3">

//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                       <Building2 size={21} />
//                     </div>

//                     <div className="min-w-0">

//                       <h2 className="truncate font-semibold text-slate-900">
//                         {company.name}
//                       </h2>

//                       <p className="text-xs text-slate-400">
//                         Company #{company.id}
//                       </p>

//                     </div>

//                   </div>

//                   {/* ====================================
//                       ACTION BUTTONS
//                   ==================================== */}
//                   <div className="ml-3 flex shrink-0 gap-1">

//                     {/* EDIT */}
//                   <Link
//   to={`/companies/${company.id}/edit`}
//   className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
//   title="Edit Company"
// >
//   <Pencil size={17} />
// </Link>

//                     {/* DELETE */}
//                     <button
//                       type="button"
//                       onClick={() => handleDelete(company.id)}
//                       className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
//                       title="Delete Company"
//                     >
//                       <Trash2 size={17} />
//                     </button>

//                   </div>

//                 </div>

//                 {/* ======================================
//                     COMPANY DETAILS
//                 ====================================== */}
//                 <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

//                   {/* EMAIL */}
//                   {company.email && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">

//                       <Mail
//                         size={16}
//                         className="shrink-0 text-slate-400"
//                       />

//                       <span className="truncate">
//                         {company.email}
//                       </span>

//                     </div>
//                   )}

//                   {/* PHONE */}
//                   {company.phone && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">

//                       <Phone
//                         size={16}
//                         className="shrink-0 text-slate-400"
//                       />

//                       <span>
//                         {company.phone}
//                       </span>

//                     </div>
//                   )}

//                   {/* LOCATION */}
//                   {(company.city || company.state) && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">

//                       <MapPin
//                         size={16}
//                         className="shrink-0 text-slate-400"
//                       />

//                       <span className="truncate">
//                         {company.city || ""}

//                         {company.city && company.state
//                           ? `, ${company.state}`
//                           : company.state || ""}
//                       </span>

//                     </div>
//                   )}

//                   {/* ADDRESS */}
//                   {company.address && (
//                     <div className="pt-1 text-xs text-slate-400">
//                       {company.address}
//                     </div>
//                   )}

//                 </div>

//               </div>

//             ))}

//           </div>

//         )}

//       </div>
//     </div>
//   );
// };

// export default CompanyList;












import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Building2,
  Plus,
  Pencil,
  Trash2,
  MapPin,
  Mail,
  Phone,
  ArrowLeft,
} from "lucide-react";

import api from "../../services/api";

const CompanyList = () => {
  const navigate = useNavigate();

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH COMPANIES
  // ==========================================
  const fetchCompanies = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("companies/");

      setCompanies(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );
    } catch (error) {
      console.error("Error fetching companies:", error);

      setError("Unable to load companies.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOAD COMPANIES
  // ==========================================
  useEffect(() => {
    fetchCompanies();
  }, []);

  // ==========================================
  // DELETE COMPANY
  // ==========================================
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this company?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`companies/${id}/`);

      setCompanies((prev) =>
        prev.filter((company) => company.id !== id)
      );

      alert("Company deleted successfully.");
    } catch (error) {
      console.error("Error deleting company:", error);

      alert("Unable to delete company.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      <div className="mx-auto max-w-7xl">

        {/* ==========================================
            HEADER
        ========================================== */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          {/* LEFT SIDE */}
          <div className="flex items-center gap-4">

            {/* BACK BUTTON */}
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-100 hover:text-slate-900"
              title="Back to Dashboard"
            >
              <ArrowLeft size={20} />
            </button>

            {/* PAGE TITLE */}
            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <Building2 size={24} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Companies
                </h1>

                <p className="text-sm text-slate-500">
                  Manage your companies
                </p>
              </div>

            </div>

          </div>

          {/* ADD COMPANY */}
          <Link
            to="/companies/create"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Company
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
              onClick={fetchCompanies}
              className="font-medium underline transition hover:no-underline"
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
              Loading companies...
            </p>

          </div>

        ) : companies.length === 0 ? (

          /* ==========================================
              EMPTY STATE
          ========================================== */
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <Building2 size={26} />
            </div>

            <h2 className="text-lg font-semibold text-slate-900">
              No companies found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Start by creating your first company.
            </p>

            <Link
              to="/companies/create"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Create Company
            </Link>

          </div>

        ) : (

          /* ==========================================
              COMPANY GRID
          ========================================== */
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            {companies.map((company) => (

              <div
                key={company.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >

                {/* ======================================
                    COMPANY HEADER
                ====================================== */}
                <div className="flex items-start justify-between">

                  {/* COMPANY INFO */}
                  <div className="flex min-w-0 items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Building2 size={21} />
                    </div>

                    <div className="min-w-0">

                      <h2 className="truncate font-semibold text-slate-900">
                        {company.name}
                      </h2>

                      <p className="text-xs text-slate-400">
                        Company #{company.id}
                      </p>

                    </div>

                  </div>

                  {/* ====================================
                      ACTION BUTTONS
                  ==================================== */}
                  <div className="ml-3 flex shrink-0 gap-1">

                    {/* EDIT */}
                    <Link
                      to={`/companies/${company.id}/edit`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
                      title="Edit Company"
                    >
                      <Pencil size={17} />
                    </Link>

                    {/* DELETE */}
                    <button
                      type="button"
                      onClick={() => handleDelete(company.id)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      title="Delete Company"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </div>

                {/* ======================================
                    COMPANY DETAILS
                ====================================== */}
                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                  {/* EMAIL */}
                  {company.email && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <Mail
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span className="truncate">
                        {company.email}
                      </span>

                    </div>
                  )}

                  {/* PHONE */}
                  {company.phone && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <Phone
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span>
                        {company.phone}
                      </span>

                    </div>
                  )}

                  {/* LOCATION */}
                  {(company.city || company.state) && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <MapPin
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span className="truncate">

                        {company.city || ""}

                        {company.city && company.state
                          ? `, ${company.state}`
                          : company.state || ""}

                      </span>

                    </div>
                  )}

                  {/* ADDRESS */}
                  {company.address && (
                    <div className="pt-1 text-xs text-slate-400">
                      {company.address}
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

export default CompanyList;