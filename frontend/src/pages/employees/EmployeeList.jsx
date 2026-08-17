// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Users,
//   Plus,
//   Pencil,
//   Trash2,
//   Mail,
//   Phone,
//   Building2,
//   Briefcase,
// } from "lucide-react";

// import api from "../../services/api";

// const EmployeeList = () => {
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchEmployees = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await api.get("employees/");

//       setEmployees(response.data);
//     } catch (error) {
//       console.error(error);
//       setError("Unable to load employees.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const handleDelete = async (id) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this employee?"
//     );

//     if (!confirmed) return;

//     try {
//       await api.delete(`employees/${id}/`);

//       setEmployees((prev) =>
//         prev.filter((employee) => employee.id !== id)
//       );
//     } catch (error) {
//       console.error(error);
//       alert("Unable to delete employee.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 p-6">
//       <div className="mx-auto max-w-7xl">

//         {/* Header */}
//         <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

//           <div className="flex items-center gap-3">
//             <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
//               <Users size={24} />
//             </div>

//             <div>
//               <h1 className="text-2xl font-bold text-slate-900">
//                 Employees
//               </h1>

//               <p className="text-sm text-slate-500">
//                 Manage company employees
//               </p>
//             </div>
//           </div>

//           <Link
//             to="/employees/create"
//             className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
//           >
//             <Plus size={18} />
//             Add Employee
//           </Link>
//         </div>

//         {/* Error */}
//         {error && (
//           <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
//             {error}
//           </div>
//         )}

//         {/* Loading */}
//         {loading ? (
//           <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
//             <p className="text-sm text-slate-500">
//               Loading employees...
//             </p>
//           </div>
//         ) : employees.length === 0 ? (
//           /* Empty State */
//           <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">

//             <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
//               <Users size={26} />
//             </div>

//             <h2 className="text-lg font-semibold text-slate-900">
//               No employees found
//             </h2>

//             <p className="mt-1 text-sm text-slate-500">
//               Start by adding your first employee.
//             </p>

//             <Link
//               to="/employees/create"
//               className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
//             >
//               <Plus size={18} />
//               Add Employee
//             </Link>
//           </div>
//         ) : (
//           /* Employee Grid */
//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

//             {employees.map((employee) => (
//               <div
//                 key={employee.id}
//                 className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
//               >

//                 {/* Header */}
//                 <div className="flex items-start justify-between">

//                   <div className="flex items-center gap-3">

//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                       <Users size={21} />
//                     </div>

//                     <div>
//                       <h2 className="font-semibold text-slate-900">
//                         {employee.first_name} {employee.last_name}
//                       </h2>

//                       <p className="text-xs text-slate-400">
//                         {employee.employee_code || `Employee #${employee.id}`}
//                       </p>
//                     </div>

//                   </div>

//                   <div className="flex gap-1">

//                     <Link
//                       to={`/employees/edit/${employee.id}`}
//                       className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-blue-600"
//                       title="Edit"
//                     >
//                       <Pencil size={17} />
//                     </Link>

//                     <button
//                       onClick={() => handleDelete(employee.id)}
//                       className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
//                       title="Delete"
//                     >
//                       <Trash2 size={17} />
//                     </button>

//                   </div>
//                 </div>

//                 {/* Details */}
//                 <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

//                   {employee.email && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">
//                       <Mail
//                         size={16}
//                         className="text-slate-400"
//                       />

//                       <span className="truncate">
//                         {employee.email}
//                       </span>
//                     </div>
//                   )}

//                   {employee.phone && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">
//                       <Phone
//                         size={16}
//                         className="text-slate-400"
//                       />

//                       <span>
//                         {employee.phone}
//                       </span>
//                     </div>
//                   )}

//                   {employee.company_name && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">
//                       <Building2
//                         size={16}
//                         className="text-slate-400"
//                       />

//                       <span>
//                         {employee.company_name}
//                       </span>
//                     </div>
//                   )}

//                   {employee.post && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">
//                       <Briefcase
//                         size={16}
//                         className="text-slate-400"
//                       />

//                       <span>
//                         {employee.post}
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

// export default EmployeeList;












import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Users,
  Plus,
  Pencil,
  Trash2,
  Mail,
  Phone,
  Building2,
  GitBranch,
  Briefcase,
  Filter,
  X,
  ArrowLeft,
} from "lucide-react";

import api from "../../services/api";

const EmployeeList = () => {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [branches, setBranches] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // Filters
  // =========================

  const [companyFilter, setCompanyFilter] = useState("");
  const [branchFilter, setBranchFilter] = useState("");
  const [postFilter, setPostFilter] = useState("");

  // =========================
  // Fetch Employees
  // =========================

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("employees/");

      setEmployees(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );
    } catch (error) {
      console.error("Error fetching employees:", error);

      setError("Unable to load employees.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Fetch Companies
  // =========================

  const fetchCompanies = async () => {
    try {
      const response = await api.get("companies/");

      setCompanies(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );
    } catch (error) {
      console.error("Error fetching companies:", error);
    }
  };

  // =========================
  // Fetch Branches
  // =========================

  const fetchBranches = async () => {
    try {
      const response = await api.get("branches/");

      setBranches(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );
    } catch (error) {
      console.error("Error fetching branches:", error);
    }
  };

  // =========================
  // Initial Load
  // =========================

  useEffect(() => {
    fetchEmployees();
    fetchCompanies();
    fetchBranches();
  }, []);

  // =========================
  // Delete Employee
  // =========================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`employees/${id}/`);

      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== id)
      );
    } catch (error) {
      console.error("Error deleting employee:", error);

      setError("Unable to delete employee.");
    }
  };

  // =========================
  // Get Unique Posts
  // =========================

  const posts = useMemo(() => {
    const uniquePosts = employees
      .map((employee) => employee.post)
      .filter(Boolean);

    return [...new Set(uniquePosts)];
  }, [employees]);

  // =========================
  // Filter Branches
  // =========================

  const filteredBranches = useMemo(() => {
    if (!companyFilter) {
      return branches;
    }

    return branches.filter((branch) => {
      const branchCompanyId =
        branch.company?.id ??
        branch.company_id ??
        branch.company;

      return (
        String(branchCompanyId) ===
        String(companyFilter)
      );
    });
  }, [branches, companyFilter]);

  // =========================
  // Filter Employees
  // =========================

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      // Company
      const employeeCompanyId =
        employee.company?.id ??
        employee.company_id ??
        employee.company;

      const selectedCompany = companies.find(
        (company) =>
          String(company.id) ===
          String(companyFilter)
      );

      const matchesCompany =
        !companyFilter ||
        String(employeeCompanyId) ===
          String(companyFilter) ||
        String(employee.company_name || "").toLowerCase() ===
          String(selectedCompany?.name || "").toLowerCase();

      // Branch
      const employeeBranchId =
        employee.branch?.id ??
        employee.branch_id ??
        employee.branch;

      const selectedBranch = branches.find(
        (branch) =>
          String(branch.id) ===
          String(branchFilter)
      );

      const matchesBranch =
        !branchFilter ||
        String(employeeBranchId) ===
          String(branchFilter) ||
        String(employee.branch_name || "").toLowerCase() ===
          String(selectedBranch?.name || "").toLowerCase();

      // Post
      const matchesPost =
        !postFilter ||
        String(employee.post || "").toLowerCase() ===
          String(postFilter).toLowerCase();

      return (
        matchesCompany &&
        matchesBranch &&
        matchesPost
      );
    });
  }, [
    employees,
    companies,
    branches,
    companyFilter,
    branchFilter,
    postFilter,
  ]);

  // =========================
  // Clear Filters
  // =========================

  const clearFilters = () => {
    setCompanyFilter("");
    setBranchFilter("");
    setPostFilter("");
  };

  const hasFilters =
    companyFilter ||
    branchFilter ||
    postFilter;

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">

        {/* =========================
            HEADER
        ========================= */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          {/* LEFT SIDE */}
          <div className="flex items-center gap-3">

            {/* BACK BUTTON */}
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-100 hover:text-slate-900"
              title="Go Back"
            >
              <ArrowLeft size={20} />
            </button>

            {/* ICON */}
            <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
              <Users size={24} />
            </div>

            {/* TITLE */}
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Employees
              </h1>

              <p className="text-sm text-slate-500">
                Manage company employees
              </p>
            </div>

          </div>

          {/* ADD EMPLOYEE */}
          <Link
            to="/employees/create"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Employee
          </Link>

        </div>

        {/* =========================
            ERROR
        ========================= */}

        {error && (
          <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">

            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="rounded-md p-1 text-red-500 transition hover:bg-red-100 hover:text-red-700"
            >
              <X size={17} />
            </button>

          </div>
        )}

        {/* =========================
            FILTERS
        ========================= */}

        {!loading && employees.length > 0 && (
          <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            {/* Filter Header */}
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-2">

                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Filter size={18} />
                </div>

                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Filter Employees
                  </h2>

                  <p className="text-xs text-slate-500">
                    Filter employees by company, branch or post
                  </p>
                </div>

              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600 transition hover:text-red-700"
                >
                  <X size={16} />
                  Clear Filters
                </button>
              )}

            </div>

            {/* Filter Fields */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

              {/* COMPANY */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Company
                </label>

                <select
                  value={companyFilter}
                  onChange={(e) => {
                    setCompanyFilter(e.target.value);
                    setBranchFilter("");
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">
                    All Companies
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

              {/* BRANCH */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Branch
                </label>

                <select
                  value={branchFilter}
                  onChange={(e) =>
                    setBranchFilter(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">
                    All Branches
                  </option>

                  {filteredBranches.map((branch) => (
                    <option
                      key={branch.id}
                      value={branch.id}
                    >
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* POST */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Post
                </label>

                <select
                  value={postFilter}
                  onChange={(e) =>
                    setPostFilter(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">
                    All Posts
                  </option>

                  {posts.map((post) => (
                    <option
                      key={post}
                      value={post}
                    >
                      {post}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* RESULT COUNT */}
            <div className="mt-4 border-t border-slate-100 pt-4">

              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-900">
                  {filteredEmployees.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-900">
                  {employees.length}
                </span>{" "}
                employees
              </p>

            </div>

          </div>
        )}

        {/* =========================
            LOADING
        ========================= */}

        {loading ? (

          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

            <p className="text-sm text-slate-500">
              Loading employees...
            </p>

          </div>

        ) : filteredEmployees.length === 0 ? (

          /* =========================
              EMPTY STATE
          ========================= */

          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <Users size={26} />
            </div>

            <h2 className="text-lg font-semibold text-slate-900">
              {employees.length === 0
                ? "No employees found"
                : "No matching employees"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {employees.length === 0
                ? "Start by creating your first employee."
                : "Try changing or clearing your filters."}
            </p>

            {employees.length === 0 ? (

              <Link
                to="/employees/create"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                <Plus size={18} />
                Create Employee
              </Link>

            ) : (

              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                <X size={18} />
                Clear Filters
              </button>

            )}

          </div>

        ) : (

          /* =========================
              EMPLOYEE GRID
          ========================= */

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            {filteredEmployees.map((employee) => (

              <div
                key={employee.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >

                {/* =========================
                    EMPLOYEE HEADER
                ========================= */}

                <div className="flex items-start justify-between">

                  <div className="flex min-w-0 items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Users size={21} />
                    </div>

                    <div className="min-w-0">

                      <h2 className="truncate font-semibold text-slate-900">
                        {employee.first_name}{" "}
                        {employee.last_name}
                      </h2>

                      <p className="text-xs text-slate-400">
                        {employee.employee_code || "No code"}
                      </p>

                    </div>

                  </div>

                  {/* =========================
                      ACTIONS
                  ========================= */}

                  <div className="ml-3 flex shrink-0 items-center gap-1">

                    {/* EDIT */}
                    <Link
                      to={`/employees/edit/${employee.id}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
                      title="Edit Employee"
                    >
                      <Pencil size={17} />
                    </Link>

                    {/* DELETE */}
                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(employee.id)
                      }
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      title="Delete Employee"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </div>

                {/* =========================
                    DETAILS
                ========================= */}

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                  {/* EMAIL */}
                  {employee.email && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <Mail
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span className="truncate">
                        {employee.email}
                      </span>

                    </div>
                  )}

                  {/* PHONE */}
                  {employee.phone && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <Phone
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span>
                        {employee.phone}
                      </span>

                    </div>
                  )}

                  {/* COMPANY */}
                  {employee.company_name && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <Building2
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span className="truncate">
                        {employee.company_name}
                      </span>

                    </div>
                  )}

                  {/* BRANCH */}
                  {employee.branch_name && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <GitBranch
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span className="truncate">
                        {employee.branch_name}
                      </span>

                    </div>
                  )}

                  {/* POST */}
                  {employee.post && (
                    <div className="flex items-center gap-3">

                      <Briefcase
                        size={16}
                        className="shrink-0 text-slate-400"
                      />

                      <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                        {employee.post}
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

export default EmployeeList;