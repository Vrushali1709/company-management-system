// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   GitBranch,
//   Plus,
//   Pencil,
//   Trash2,
//   Building2,
//   MapPin,
//   Phone,
  
// } from "lucide-react";

// import api from "../../services/api";

// const BranchList = () => {
//   const [branches, setBranches] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // ==========================================
//   // FETCH BRANCHES
//   // ==========================================
//   const fetchBranches = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await api.get("branches/");

//       setBranches(response.data);
//     } catch (error) {
//       console.error("Error fetching branches:", error);

//       setError("Unable to load branches.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBranches();
//   }, []);

//   // ==========================================
//   // DELETE BRANCH
//   // ==========================================
//   const handleDelete = async (id) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this branch?"
//     );

//     if (!confirmed) return;

//     try {
//       await api.delete(`branches/${id}/`);

//       setBranches((prev) =>
//         prev.filter((branch) => branch.id !== id)
//       );
//     } catch (error) {
//       console.error("Error deleting branch:", error);

//       alert("Unable to delete branch.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 p-6">

//       <div className="mx-auto max-w-7xl">

//         {/* HEADER */}
//         <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

//           <div className="flex items-center gap-3">

//             <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
//               <GitBranch size={24} />
//             </div>

//             <div>
//               <h1 className="text-2xl font-bold text-slate-900">
//                 Branches
//               </h1>

//               <p className="text-sm text-slate-500">
//                 Manage company branches
//               </p>
//             </div>

//           </div>

//           <Link
//             to="/branches/create"
//             className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
//           >
//             <Plus size={18} />
//             Add Branch
//           </Link>

//         </div>

//         {/* ERROR */}
//         {error && (
//           <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">

//             <span>{error}</span>

//             <button
//               onClick={fetchBranches}
//               className="font-medium underline"
//             >
//               Retry
//             </button>

//           </div>
//         )}

//         {/* LOADING */}
//         {loading ? (

//           <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

//             <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"></div>

//             <p className="text-sm text-slate-500">
//               Loading branches...
//             </p>

//           </div>

//         ) : branches.length === 0 ? (

//           /* EMPTY */
//           <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">

//             <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
//               <GitBranch size={26} />
//             </div>

//             <h2 className="text-lg font-semibold text-slate-900">
//               No branches found
//             </h2>

//             <p className="mt-1 text-sm text-slate-500">
//               Start by creating a branch.
//             </p>

//             <Link
//               to="/branches/create"
//               className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
//             >
//               <Plus size={18} />
//               Create Branch
//             </Link>

//           </div>

//         ) : (

//           /* BRANCH GRID */
//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

//             {branches.map((branch) => (

//               <div
//                 key={branch.id}
//                 className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
//               >

//                 {/* HEADER */}
//                 <div className="flex items-start justify-between">

//                   <div className="flex min-w-0 items-center gap-3">

//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                       <GitBranch size={21} />
//                     </div>

//                     <div className="min-w-0">

//                       <h2 className="truncate font-semibold text-slate-900">
//                         {branch.name}
//                       </h2>

//                       <p className="text-xs text-slate-400">
//                         Code: {branch.code}
//                       </p>

//                     </div>

//                   </div>

//                   {/* ACTIONS */}
//                   <div className="ml-3 flex shrink-0 gap-1">

//                     <Link
//                       to={`/branches/${branch.id}/edit`}
//                       className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
//                       title="Edit Branch"
//                     >
//                       <Pencil size={17} />
//                     </Link>

//                     <button
//                       type="button"
//                       onClick={() => handleDelete(branch.id)}
//                       className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
//                       title="Delete Branch"
//                     >
//                       <Trash2 size={17} />
//                     </button>

//                   </div>

//                 </div>

//                 {/* DETAILS */}
//                 <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

//                   {/* COMPANY */}
//                   <div className="flex items-center gap-3 text-sm text-slate-600">

//                     <Building2
//                       size={16}
//                       className="shrink-0 text-slate-400"
//                     />

//                     <span className="truncate">
//                       {branch.company_name}
//                     </span>

//                   </div>

//                   {/* LOCATION */}
//                   {(branch.city || branch.state) && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">

//                       <MapPin
//                         size={16}
//                         className="shrink-0 text-slate-400"
//                       />

//                       <span>
//                         {branch.city || ""}

//                         {branch.city && branch.state
//                           ? `, ${branch.state}`
//                           : branch.state || ""}
//                       </span>

//                     </div>
//                   )}

//                   {/* PHONE */}
//                   {branch.phone && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">

//                       <Phone
//                         size={16}
//                         className="shrink-0 text-slate-400"
//                       />

//                       <span>
//                         {branch.phone}
//                       </span>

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

// export default BranchList;











import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  GitBranch,
  Plus,
  Pencil,
  Trash2,
  Building2,
  MapPin,
  Phone,
  ArrowLeft,
} from "lucide-react";

import api from "../../services/api";

const BranchList = () => {
  const navigate = useNavigate();

  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH BRANCHES
  // ==========================================
  const fetchBranches = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("branches/");

      setBranches(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );
    } catch (error) {
      console.error("Error fetching branches:", error);

      setError("Unable to load branches.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================
  useEffect(() => {
    fetchBranches();
  }, []);

  // ==========================================
  // DELETE BRANCH
  // ==========================================
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this branch?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`branches/${id}/`);

      setBranches((prev) =>
        prev.filter((branch) => branch.id !== id)
      );
    } catch (error) {
      console.error("Error deleting branch:", error);

      setError("Unable to delete branch.");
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
                <GitBranch size={24} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Branches
                </h1>

                <p className="text-sm text-slate-500">
                  Manage company branches
                </p>
              </div>

            </div>

          </div>

          {/* ADD BRANCH */}
          <Link
            to="/branches/create"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Branch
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
              onClick={fetchBranches}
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
              Loading branches...
            </p>

          </div>

        ) : branches.length === 0 ? (

          /* ==========================================
              EMPTY STATE
          ========================================== */
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <GitBranch size={26} />
            </div>

            <h2 className="text-lg font-semibold text-slate-900">
              No branches found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Start by creating a branch.
            </p>

            <Link
              to="/branches/create"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Create Branch
            </Link>

          </div>

        ) : (

          /* ==========================================
              BRANCH GRID
          ========================================== */
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            {branches.map((branch) => (

              <div
                key={branch.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >

                {/* ======================================
                    BRANCH HEADER
                ====================================== */}
                <div className="flex items-start justify-between">

                  <div className="flex min-w-0 items-center gap-3">

                    {/* ICON */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <GitBranch size={21} />
                    </div>

                    {/* NAME + CODE */}
                    <div className="min-w-0">

                      <h2 className="truncate font-semibold text-slate-900">
                        {branch.name}
                      </h2>

                      <p className="text-xs text-slate-400">
                        Code: {branch.code || "No code"}
                      </p>

                    </div>

                  </div>

                  {/* ====================================
                      ACTIONS
                  ==================================== */}
                  <div className="ml-3 flex shrink-0 gap-1">

                    {/* EDIT */}
                    <Link
                      to={`/branches/${branch.id}/edit`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
                      title="Edit Branch"
                    >
                      <Pencil size={17} />
                    </Link>

                    {/* DELETE */}
                    <button
                      type="button"
                      onClick={() => handleDelete(branch.id)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      title="Delete Branch"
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
                  {branch.company_name && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <Building2
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span className="truncate">
                        {branch.company_name}
                      </span>

                    </div>
                  )}

                  {/* LOCATION */}
                  {(branch.city || branch.state) && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <MapPin
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span className="truncate">
                        {branch.city || ""}

                        {branch.city && branch.state
                          ? `, ${branch.state}`
                          : branch.state || ""}
                      </span>

                    </div>
                  )}

                  {/* PHONE */}
                  {branch.phone && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <Phone
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span>
                        {branch.phone}
                      </span>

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

export default BranchList;