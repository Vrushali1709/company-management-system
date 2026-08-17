// import { useEffect, useState } from "react";
// import {
//   Building2,
//   GitBranch,
//   Users,
//   ArrowRight,
//   Mail,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// import api from "../services/api";

// const Dashboard = () => {
//   const [companies, setCompanies] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [employees, setEmployees] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const [
//         companiesResponse,
//         branchesResponse,
//         employeesResponse,
//       ] = await Promise.all([
//         api.get("companies/"),
//         api.get("branches/"),
//         api.get("employees/"),
//       ]);

//       setCompanies(companiesResponse.data);
//       setBranches(branchesResponse.data);
//       setEmployees(employeesResponse.data);
//     } catch (error) {
//       console.error(error);
//       setError("Unable to load dashboard data.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   return (
//     <div className="min-h-screen bg-slate-50 p-6">
//       <div className="mx-auto max-w-7xl">

//         {/* Header */}
//         <div className="mb-7">
//           <h1 className="text-2xl font-bold text-slate-900">
//             Dashboard
//           </h1>

//           <p className="mt-1 text-sm text-slate-500">
//             Overview of your company management system
//           </p>
//         </div>

//         {/* Error */}
//         {error && (
//           <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
//             {error}
//           </div>
//         )}

//         {/* Stats */}
//         <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

//           {/* Companies */}
//           <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//             <div className="flex items-center justify-between">

//               <div>
//                 <p className="text-sm font-medium text-slate-500">
//                   Total Companies
//                 </p>

//                 <h2 className="mt-2 text-3xl font-bold text-slate-900">
//                   {loading ? "—" : companies.length}
//                 </h2>
//               </div>

//               <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
//                 <Building2 size={25} />
//               </div>

//             </div>

//             <Link
//               to="/companies"
//               className="mt-5 flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
//             >
//               View companies
//               <ArrowRight size={15} />
//             </Link>
//           </div>

//           {/* Branches */}
//           <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//             <div className="flex items-center justify-between">

//               <div>
//                 <p className="text-sm font-medium text-slate-500">
//                   Total Branches
//                 </p>

//                 <h2 className="mt-2 text-3xl font-bold text-slate-900">
//                   {loading ? "—" : branches.length}
//                 </h2>
//               </div>

//               <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
//                 <GitBranch size={25} />
//               </div>

//             </div>

//             <Link
//               to="/branches"
//               className="mt-5 flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
//             >
//               View branches
//               <ArrowRight size={15} />
//             </Link>
//           </div>

//           {/* Employees */}
//           <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//             <div className="flex items-center justify-between">

//               <div>
//                 <p className="text-sm font-medium text-slate-500">
//                   Total Employees
//                 </p>

//                 <h2 className="mt-2 text-3xl font-bold text-slate-900">
//                   {loading ? "—" : employees.length}
//                 </h2>
//               </div>

//               <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
//                 <Users size={25} />
//               </div>

//             </div>

//             <Link
//               to="/employees"
//               className="mt-5 flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700"
//             >
//               View employees
//               <ArrowRight size={15} />
//             </Link>
//           </div>

//         </div>

//         {/* Recent Employees */}
//         <div className="mt-7 rounded-2xl border border-slate-200 bg-white shadow-sm">

//           <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

//             <div>
//               <h2 className="font-semibold text-slate-900">
//                 Employees
//               </h2>

//               <p className="mt-1 text-sm text-slate-500">
//                 Recently added employees
//               </p>
//             </div>

//             <Link
//               to="/employees"
//               className="text-sm font-medium text-blue-600 hover:text-blue-700"
//             >
//               View all
//             </Link>

//           </div>

//           {loading ? (
//             <div className="p-8 text-center text-sm text-slate-500">
//               Loading employees...
//             </div>
//           ) : employees.length === 0 ? (
//             <div className="p-10 text-center">

//               <Users
//                 size={30}
//                 className="mx-auto text-slate-300"
//               />

//               <p className="mt-3 text-sm text-slate-500">
//                 No employees added yet.
//               </p>

//               <Link
//                 to="/employees/create"
//                 className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
//               >
//                 Add Employee
//               </Link>

//             </div>
//           ) : (
//             <div className="divide-y divide-slate-100">

//               {employees.slice(0, 5).map((employee) => (
//                 <div
//                   key={employee.id}
//                   className="flex items-center justify-between px-6 py-4"
//                 >

//                   <div className="flex items-center gap-3">

//                     <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
//                       <Users size={19} />
//                     </div>

//                     <div>
//                       <p className="font-medium text-slate-900">
//                         {employee.first_name}{" "}
//                         {employee.last_name}
//                       </p>

//                       <p className="text-xs text-slate-400">
//                         {employee.employee_code || "No code"}
//                       </p>
//                     </div>

//                   </div>

//                   <div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
//                     <Mail size={15} />

//                     <span>
//                       {employee.email || "No email"}
//                     </span>
//                   </div>

//                 </div>
//               ))}

//             </div>
//           )}

//         </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;














import { useEffect, useState } from "react";
import {
  Building2,
  GitBranch,
  Users,
  ArrowRight,
  Mail,
  UserPlus,
  BriefcaseBusiness,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";

import api from "../services/api";

const Dashboard = () => {
  const [companies, setCompanies] = useState([]);
  const [branches, setBranches] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH DASHBOARD DATA
  // ==========================================
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        companiesResponse,
        branchesResponse,
        employeesResponse,
      ] = await Promise.all([
        api.get("companies/"),
        api.get("branches/"),
        api.get("employees/"),
      ]);

      setCompanies(
        Array.isArray(companiesResponse.data)
          ? companiesResponse.data
          : companiesResponse.data.results || []
      );

      setBranches(
        Array.isArray(branchesResponse.data)
          ? branchesResponse.data
          : branchesResponse.data.results || []
      );

      setEmployees(
        Array.isArray(employeesResponse.data)
          ? employeesResponse.data
          : employeesResponse.data.results || []
      );
    } catch (error) {
      console.error(error);
      setError("Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // ==========================================
  // STAT CARD
  // ==========================================
  const StatCard = ({
    title,
    count,
    icon: Icon,
    iconBg,
    iconColor,
    link,
    linkColor,
  }) => {
    return (
      <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              {title}
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {loading ? "—" : count}
            </h2>
          </div>

          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
          >
            <Icon size={24} strokeWidth={2} />
          </div>
        </div>

        <Link
          to={link}
          className={`mt-5 inline-flex items-center gap-1.5 text-sm font-medium ${linkColor} transition-all group-hover:gap-2`}
        >
          View details
          <ArrowRight size={15} />
        </Link>
      </div>
    );
  };

  // ==========================================
  // UI
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* ==========================================
            HEADER
        ========================================== */}
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />

              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Company Management
              </p>
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Overview of your company management system
            </p>
          </div>

          {/* Refresh */}
          <button
            type="button"
            onClick={fetchDashboardData}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* ==========================================
            ERROR
        ========================================== */}
        {error && (
          <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-red-600">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchDashboardData}
              className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-red-600 hover:text-red-700 sm:self-auto"
            >
              Try again
              <ArrowRight size={14} />
            </button>
          </div>
        )}

        {/* ==========================================
            STATS
        ========================================== */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          <StatCard
            title="Total Companies"
            count={companies.length}
            icon={Building2}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            link="/companies"
            linkColor="text-blue-600"
          />

          <StatCard
            title="Total Branches"
            count={branches.length}
            icon={GitBranch}
            iconBg="bg-indigo-50"
            iconColor="text-indigo-600"
            link="/branches"
            linkColor="text-indigo-600"
          />

          <StatCard
            title="Total Employees"
            count={employees.length}
            icon={Users}
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
            link="/employees"
            linkColor="text-emerald-600"
          />

        </div>

        {/* ==========================================
            QUICK ACTIONS
        ========================================== */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-4">
            <h2 className="font-semibold text-slate-900">
              Quick Actions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Quickly add new records to your system
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

            {/* Add Company */}
            <Link
              to="/companies/create"
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Building2 size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800">
                  Add Company
                </p>

                <p className="text-xs text-slate-500">
                  Create a company
                </p>
              </div>

              <ArrowRight
                size={16}
                className="ml-auto text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
              />
            </Link>

            {/* Add Branch */}
            <Link
              to="/branches/create"
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-indigo-200 hover:bg-indigo-50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                <GitBranch size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800">
                  Add Branch
                </p>

                <p className="text-xs text-slate-500">
                  Create a new branch
                </p>
              </div>

              <ArrowRight
                size={16}
                className="ml-auto text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
              />
            </Link>

            {/* Add Employee */}
            <Link
              to="/employees/create"
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-emerald-200 hover:bg-emerald-50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <UserPlus size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800">
                  Add Employee
                </p>

                <p className="text-xs text-slate-500">
                  Create an employee
                </p>
              </div>

              <ArrowRight
                size={16}
                className="ml-auto text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-600"
              />
            </Link>

          </div>
        </div>

        {/* ==========================================
            RECENT EMPLOYEES
        ========================================== */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Section Header */}
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <Users size={19} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  Recent Employees
                </h2>

                <p className="mt-0.5 text-xs text-slate-500">
                  Recently added employees
                </p>
              </div>

            </div>

            <Link
              to="/employees"
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              View all
              <ArrowRight size={15} />
            </Link>

          </div>

          {/* Loading */}
          {loading ? (
            <div className="flex items-center justify-center p-12">
              <div className="text-center">
                <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

                <p className="text-sm text-slate-500">
                  Loading employees...
                </p>
              </div>
            </div>

          ) : employees.length === 0 ? (

            /* Empty */
            <div className="p-12 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Users size={25} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-slate-800">
                No employees yet
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Start by adding your first employee.
              </p>

              <Link
                to="/employees/create"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                <UserPlus size={17} />
                Add Employee
              </Link>

            </div>

          ) : (

            /* Employee List */
            <div className="divide-y divide-slate-100">

              {employees.slice(0, 5).map((employee) => (

                <div
                  key={employee.id}
                  className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >

                  {/* Employee */}
                  <div className="flex min-w-0 items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Users size={18} />
                    </div>

                    <div className="min-w-0">

                      <p className="truncate text-sm font-semibold text-slate-900">
                        {employee.first_name}{" "}
                        {employee.last_name}
                      </p>

                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">

                        <span className="text-xs text-slate-400">
                          {employee.employee_code || "No code"}
                        </span>

                        {employee.post && (
                          <>
                            <span className="text-slate-300">
                              •
                            </span>

                            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                              <BriefcaseBusiness size={12} />
                              {employee.post}
                            </span>
                          </>
                        )}

                      </div>

                    </div>

                  </div>

                  {/* Email */}
                  <div className="flex min-w-0 items-center gap-2 text-sm text-slate-500 sm:max-w-xs">

                    <Mail
                      size={15}
                      className="shrink-0 text-slate-400"
                    />

                    <span className="truncate">
                      {employee.email || "No email"}
                    </span>

                  </div>

                </div>

              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default Dashboard;