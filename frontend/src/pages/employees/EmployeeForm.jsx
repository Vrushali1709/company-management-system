// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Users,
//   Save,
// } from "lucide-react";

// import api from "../../services/api";

// const EmployeeForm = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const isEdit = Boolean(id);

//   // =========================
//   // State
//   // =========================

//   const [companies, setCompanies] = useState([]);
//   const [branches, setBranches] = useState([]);

//   const [formData, setFormData] = useState({
//     first_name: "",
//     last_name: "",
//     employee_code: "",
//     email: "",
//     phone: "",
//     company: "",
//     branch: "",
//     post: "",
//     joining_date: "",
//   });

//   const [pageLoading, setPageLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   // =========================
//   // Fetch Companies
//   // =========================

//   const fetchCompanies = async () => {
//     const response = await api.get("companies/");

//     setCompanies(
//       Array.isArray(response.data)
//         ? response.data
//         : response.data.results || []
//     );
//   };

//   // =========================
//   // Fetch Branches
//   // =========================

//   const fetchBranches = async () => {
//     const response = await api.get("branches/");

//     setBranches(
//       Array.isArray(response.data)
//         ? response.data
//         : response.data.results || []
//     );
//   };

//   // =========================
//   // Get ID Helper
//   // =========================

//   const getRelationId = (value, fallback = "") => {
//     if (value === null || value === undefined) {
//       return fallback;
//     }

//     if (typeof value === "object") {
//       return value.id ?? fallback;
//     }

//     return value;
//   };

//   // =========================
//   // Fetch Employee
//   // =========================

//   const fetchEmployee = async () => {
//     const response = await api.get(`employees/${id}/`);

//     const employee = response.data;

//     setFormData({
//       first_name: employee.first_name || "",
//       last_name: employee.last_name || "",
//       employee_code: employee.employee_code || "",
//       email: employee.email || "",
//       phone: employee.phone || "",

//       company: String(
//         getRelationId(
//           employee.company,
//           employee.company_id
//         ) || ""
//       ),

//       branch: String(
//         getRelationId(
//           employee.branch,
//           employee.branch_id
//         ) || ""
//       ),

//       post: employee.post || "",

//       joining_date: employee.joining_date
//         ? employee.joining_date.substring(0, 10)
//         : "",
//     });
//   };

//   // =========================
//   // Initial Load
//   // =========================

//   useEffect(() => {
//     let mounted = true;

//     const loadData = async () => {
//       try {
//         setPageLoading(true);
//         setError("");

//         await Promise.all([
//           fetchCompanies(),
//           fetchBranches(),
//         ]);

//         if (isEdit) {
//           await fetchEmployee();
//         }
//       } catch (error) {
//         console.error("Employee form error:", error);

//         if (mounted) {
//           setError(
//             error.response?.data
//               ? JSON.stringify(error.response.data)
//               : "Unable to load employee form."
//           );
//         }
//       } finally {
//         if (mounted) {
//           setPageLoading(false);
//         }
//       }
//     };

//     loadData();

//     return () => {
//       mounted = false;
//     };
//   }, [id]);

//   // =========================
//   // Handle Change
//   // =========================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "company") {
//       setFormData((prev) => ({
//         ...prev,
//         company: value,
//         branch: "",
//       }));

//       return;
//     }

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // =========================
//   // Filter Branches
//   // =========================

//   const filteredBranches = branches.filter((branch) => {
//     const branchCompanyId =
//       branch.company?.id ??
//       branch.company_id ??
//       branch.company;

//     return (
//       String(branchCompanyId) ===
//       String(formData.company)
//     );
//   });

//   // =========================
//   // Submit
//   // =========================

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setSaving(true);
//     setError("");

//     try {
//       if (!formData.company) {
//         setError("Please select a company.");
//         setSaving(false);
//         return;
//       }

//       if (!formData.post) {
//         setError("Please select a post.");
//         setSaving(false);
//         return;
//       }

//       const payload = {
//         first_name: formData.first_name.trim(),
//         last_name: formData.last_name.trim(),
//         employee_code: formData.employee_code.trim(),
//         email: formData.email.trim(),
//         phone: formData.phone.trim(),

//         company: Number(formData.company),

//         branch: formData.branch
//           ? Number(formData.branch)
//           : null,

//         post: formData.post,

//         joining_date:
//           formData.joining_date || null,
//       };

//       console.log("Employee Payload:", payload);

//       if (isEdit) {
//         await api.put(
//           `employees/${id}/`,
//           payload
//         );
//       } else {
//         await api.post(
//           "employees/",
//           payload
//         );
//       }

//       navigate("/employees");
//     } catch (error) {
//       console.error("Save employee error:", error);

//       const backendError =
//         error.response?.data;

//       if (backendError) {
//         setError(
//           typeof backendError === "string"
//             ? backendError
//             : JSON.stringify(backendError)
//         );
//       } else {
//         setError(
//           "Unable to save employee. Please try again."
//         );
//       }
//     } finally {
//       setSaving(false);
//     }
//   };

//   // =========================
//   // Loading
//   // =========================

//   if (pageLoading) {
//     return (
//       <div className="min-h-screen bg-slate-50 p-6">
//         <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
//           <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

//           <p className="text-sm text-slate-500">
//             Loading employee form...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // =========================
//   // UI
//   // =========================

//   return (
//     <div className="min-h-screen bg-slate-50 p-6">

//       <div className="mx-auto max-w-5xl">

//         {/* Header */}
//         <div className="mb-6 flex items-center gap-4">

//           <button
//             type="button"
//             onClick={() => navigate("/employees")}
//             className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:bg-slate-100"
//           >
//             <ArrowLeft size={20} />
//           </button>

//           <div className="flex items-center gap-3">

//             <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
//               <Users size={23} />
//             </div>

//             <div>

//               <h1 className="text-2xl font-bold text-slate-900">
//                 {isEdit
//                   ? "Edit Employee"
//                   : "Create Employee"}
//               </h1>

//               <p className="mt-1 text-sm text-slate-500">
//                 {isEdit
//                   ? "Update employee information"
//                   : "Add a new employee to the system"}
//               </p>

//             </div>

//           </div>

//         </div>

//         {/* Main Card */}
//         <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

//           {/* Card Header */}
//           <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-5">

//             <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
//               <Users size={22} />
//             </div>

//             <div>

//               <h2 className="font-semibold text-slate-900">
//                 Employee Information
//               </h2>

//               <p className="text-sm text-slate-500">
//                 Enter the employee details
//               </p>

//             </div>

//           </div>

//           {/* Form */}
//           <form onSubmit={handleSubmit}>

//             <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">

//               {/* First Name */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-slate-700">
//                   First Name *
//                 </label>

//                 <input
//                   type="text"
//                   name="first_name"
//                   value={formData.first_name}
//                   onChange={handleChange}
//                   required
//                   placeholder="Enter first name"
//                   className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>

//               {/* Last Name */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-slate-700">
//                   Last Name *
//                 </label>

//                 <input
//                   type="text"
//                   name="last_name"
//                   value={formData.last_name}
//                   onChange={handleChange}
//                   required
//                   placeholder="Enter last name"
//                   className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>

//               {/* Employee Code */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-slate-700">
//                   Employee Code *
//                 </label>

//                 <input
//                   type="text"
//                   name="employee_code"
//                   value={formData.employee_code}
//                   onChange={handleChange}
//                   required
//                   placeholder="EMP001"
//                   className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-slate-700">
//                   Email *
//                 </label>

//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   placeholder="employee@example.com"
//                   className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>

//               {/* Phone */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-slate-700">
//                   Phone
//                 </label>

//                 <input
//                   type="text"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="9876543210"
//                   className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>

//               {/* Post */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-slate-700">
//                   Post *
//                 </label>

//                 <select
//                   name="post"
//                   value={formData.post}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 >
//                   <option value="">
//                     Select post
//                   </option>

//                   <option value="Admin">
//                     Admin
//                   </option>

//                   <option value="Manager">
//                     Manager
//                   </option>

//                   <option value="Executive">
//                     Executive
//                   </option>

//                   <option value="Employee">
//                     Employee
//                   </option>

//                   <option value="Developer">
//                     Developer
//                   </option>
//                 </select>
//               </div>

//               {/* Company */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-slate-700">
//                   Company *
//                 </label>

//                 <select
//                   name="company"
//                   value={formData.company}
//                   onChange={handleChange}
//                   required
//                   className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 >
//                   <option value="">
//                     Select company
//                   </option>

//                   {companies.map((company) => (
//                     <option
//                       key={company.id}
//                       value={company.id}
//                     >
//                       {company.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Branch */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-slate-700">
//                   Branch
//                 </label>

//                 <select
//                   name="branch"
//                   value={formData.branch}
//                   onChange={handleChange}
//                   disabled={!formData.company}
//                   className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
//                 >
//                   <option value="">
//                     {!formData.company
//                       ? "Select company first"
//                       : filteredBranches.length === 0
//                       ? "No branches found"
//                       : "Select branch"}
//                   </option>

//                   {filteredBranches.map((branch) => (
//                     <option
//                       key={branch.id}
//                       value={branch.id}
//                     >
//                       {branch.name}
//                       {branch.code
//                         ? ` (${branch.code})`
//                         : ""}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Joining Date */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-slate-700">
//                   Joining Date
//                 </label>

//                 <input
//                   type="date"
//                   name="joining_date"
//                   value={formData.joining_date}
//                   onChange={handleChange}
//                   className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>

//             </div>

//             {/* Error */}
//             {error && (
//               <div className="mx-6 mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
//                 {error}
//               </div>
//             )}

//             {/* Footer */}
//             <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-5">

//               <button
//                 type="button"
//                 onClick={() => navigate("/employees")}
//                 className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 disabled={saving}
//                 className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 <Save size={18} />

//                 {saving
//                   ? "Saving..."
//                   : isEdit
//                   ? "Update Employee"
//                   : "Save Employee"}
//               </button>

//             </div>

//           </form>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default EmployeeForm;












import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  Save,
  Loader2,
} from "lucide-react";

import api from "../../services/api";

const EmployeeForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  // ==========================================
  // STATE
  // ==========================================

  const [companies, setCompanies] = useState([]);
  const [branches, setBranches] = useState([]);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    employee_code: "",
    email: "",
    phone: "",
    company: "",
    branch: "",
    post: "",
    joining_date: "",
  });

  const [pageLoading, setPageLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // GET ID FROM RELATION
  // ==========================================

  const getRelationId = (value, fallback = "") => {
    if (value === null || value === undefined) {
      return fallback;
    }

    if (typeof value === "object") {
      return value.id ?? fallback;
    }

    return value;
  };

  // ==========================================
  // FETCH COMPANIES
  // ==========================================

  const fetchCompanies = async () => {
    const response = await api.get("companies/");

    const data = Array.isArray(response.data)
      ? response.data
      : response.data?.results || [];

    setCompanies(data);

    return data;
  };

  // ==========================================
  // FETCH BRANCHES
  // ==========================================

  const fetchBranches = async () => {
    const response = await api.get("branches/");

    const data = Array.isArray(response.data)
      ? response.data
      : response.data?.results || [];

    setBranches(data);

    return data;
  };

  // ==========================================
  // FETCH EMPLOYEE FOR EDIT
  // ==========================================

  const fetchEmployee = async () => {
    if (!id) return;

    const response = await api.get(`employees/${id}/`);

    const employee = response.data;

    const companyId = getRelationId(
      employee.company,
      employee.company_id
    );

    const branchId = getRelationId(
      employee.branch,
      employee.branch_id
    );

    setFormData({
      first_name: employee.first_name || "",
      last_name: employee.last_name || "",
      employee_code: employee.employee_code || "",
      email: employee.email || "",
      phone: employee.phone || "",

      company:
        companyId !== null &&
        companyId !== undefined &&
        companyId !== ""
          ? String(companyId)
          : "",

      branch:
        branchId !== null &&
        branchId !== undefined &&
        branchId !== ""
          ? String(branchId)
          : "",

      post: employee.post || "",

      joining_date: employee.joining_date
        ? String(employee.joining_date).substring(0, 10)
        : "",
    });
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        setPageLoading(true);
        setError("");

        // First load companies and branches
        await Promise.all([
          fetchCompanies(),
          fetchBranches(),
        ]);

        // If edit mode, fetch employee details
        if (isEdit) {
          await fetchEmployee();
        }
      } catch (error) {
        console.error(
          "Employee form loading error:",
          error
        );

        if (mounted) {
          const backendError = error.response?.data;

          if (backendError) {
            setError(
              typeof backendError === "string"
                ? backendError
                : JSON.stringify(backendError)
            );
          } else {
            setError(
              "Unable to load employee form."
            );
          }
        }
      } finally {
        if (mounted) {
          setPageLoading(false);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, [id, isEdit]);

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Company change
    // Branch automatically reset
    if (name === "company") {
      setFormData((prev) => ({
        ...prev,
        company: value,
        branch: "",
      }));

      setError("");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // ==========================================
  // FILTER BRANCHES BY COMPANY
  // ==========================================

  const filteredBranches = useMemo(() => {
    if (!formData.company) {
      return [];
    }

    return branches.filter((branch) => {
      const branchCompanyId =
        branch.company?.id ??
        branch.company_id ??
        branch.company;

      return (
        String(branchCompanyId) ===
        String(formData.company)
      );
    });
  }, [branches, formData.company]);

  // ==========================================
  // VALIDATION
  // ==========================================

  const validateForm = () => {
    if (!formData.first_name.trim()) {
      setError("First name is required.");
      return false;
    }

    if (!formData.last_name.trim()) {
      setError("Last name is required.");
      return false;
    }

    if (!formData.employee_code.trim()) {
      setError("Employee code is required.");
      return false;
    }

    if (!formData.email.trim()) {
      setError("Email is required.");
      return false;
    }

    if (!formData.company) {
      setError("Please select a company.");
      return false;
    }

    if (!formData.post) {
      setError("Please select a post.");
      return false;
    }

    return true;
  };

  // ==========================================
  // SUBMIT
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload = {
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        employee_code: formData.employee_code.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),

        company: Number(formData.company),

        branch: formData.branch
          ? Number(formData.branch)
          : null,

        post: formData.post,

        joining_date:
          formData.joining_date || null,
      };

      console.log(
        isEdit
          ? "Updating Employee:"
          : "Creating Employee:",
        payload
      );

      // ========================================
      // UPDATE
      // ========================================

      if (isEdit) {
        await api.put(
          `employees/${id}/`,
          payload
        );

        alert(
          "Employee updated successfully."
        );
      }

      // ========================================
      // CREATE
      // ========================================

      else {
        await api.post(
          "employees/",
          payload
        );

        alert(
          "Employee created successfully."
        );
      }

      // Go back to employee list
      navigate("/employees");
    } catch (error) {
      console.error(
        "Save employee error:",
        error
      );

      const backendError =
        error.response?.data;

      if (backendError) {
        if (
          typeof backendError === "object"
        ) {
          const messages = Object.entries(
            backendError
          )
            .map(([field, message]) => {
              const text = Array.isArray(message)
                ? message.join(", ")
                : String(message);

              return `${field}: ${text}`;
            })
            .join("\n");

          setError(
            messages ||
              "Unable to save employee."
          );
        } else {
          setError(String(backendError));
        }
      } else {
        setError(
          "Unable to save employee. Please try again."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-5xl">

          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">

            <Loader2
              size={32}
              className="mx-auto mb-4 animate-spin text-blue-600"
            />

            <p className="text-sm text-slate-500">
              {isEdit
                ? "Loading employee details..."
                : "Loading employee form..."}
            </p>

          </div>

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

        {/* ======================================
            HEADER
        ====================================== */}

        <div className="mb-6 flex items-center gap-4">

          <button
            type="button"
            onClick={() =>
              navigate("/employees")
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 hover:text-blue-600"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
              <Users size={23} />
            </div>

            <div>

              <h1 className="text-2xl font-bold text-slate-900">
                {isEdit
                  ? "Edit Employee"
                  : "Create Employee"}
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                {isEdit
                  ? "Update employee information"
                  : "Add a new employee to the system"}
              </p>

            </div>

          </div>

        </div>

        {/* ======================================
            ERROR
        ====================================== */}

        {error && (
          <div className="mb-5 whitespace-pre-line rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* ======================================
            MAIN CARD
        ====================================== */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* CARD HEADER */}

          <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-5">

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Users size={22} />
            </div>

            <div>

              <h2 className="font-semibold text-slate-900">
                Employee Information
              </h2>

              <p className="text-sm text-slate-500">
                {isEdit
                  ? "Update the employee details below"
                  : "Enter the employee details below"}
              </p>

            </div>

          </div>

          {/* ======================================
              FORM
          ====================================== */}

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">

              {/* FIRST NAME */}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  First Name *
                </label>

                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                  placeholder="Enter first name"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* LAST NAME */}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Last Name *
                </label>

                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  required
                  placeholder="Enter last name"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* EMPLOYEE CODE */}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Employee Code *
                </label>

                <input
                  type="text"
                  name="employee_code"
                  value={formData.employee_code}
                  onChange={handleChange}
                  required
                  placeholder="EMP001"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* EMAIL */}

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
                  placeholder="employee@example.com"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* POST */}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Post *
                </label>

                <select
                  name="post"
                  value={formData.post}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">
                    Select post
                  </option>

                  <option value="Admin">
                    Admin
                  </option>

                  <option value="Manager">
                    Manager
                  </option>

                  <option value="Executive">
                    Executive
                  </option>

                  <option value="Employee">
                    Employee
                  </option>

                  <option value="Developer">
                    Developer
                  </option>
                </select>
              </div>

              {/* COMPANY */}

              <div>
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

              {/* BRANCH */}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Branch
                </label>

                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  disabled={!formData.company}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
                >
                  <option value="">
                    {!formData.company
                      ? "Select company first"
                      : filteredBranches.length === 0
                      ? "No branches found"
                      : "Select branch"}
                  </option>

                  {filteredBranches.map(
                    (branch) => (
                      <option
                        key={branch.id}
                        value={branch.id}
                      >
                        {branch.name}
                        {branch.code
                          ? ` (${branch.code})`
                          : ""}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* JOINING DATE */}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Joining Date
                </label>

                <input
                  type="date"
                  name="joining_date"
                  value={formData.joining_date}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

            </div>

            {/* ======================================
                FOOTER
            ====================================== */}

            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-5 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() =>
                  navigate("/employees")
                }
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {saving ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />

                    {isEdit
                      ? "Updating..."
                      : "Saving..."}
                  </>
                ) : (
                  <>
                    <Save size={18} />

                    {isEdit
                      ? "Update Employee"
                      : "Save Employee"}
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

export default EmployeeForm;