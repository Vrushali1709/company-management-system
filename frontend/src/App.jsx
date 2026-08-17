// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import MainLayout from "./layouts/MainLayout";

// import Dashboard from "./pages/Dashboard";

// import CompanyList from "./pages/companies/CompanyList";
// import CompanyForm from "./pages/companies/CompanyForm";

// import BranchList from "./pages/branches/BranchList";
// import BranchForm from "./pages/branches/BranchForm";

// import EmployeeList from "./pages/employees/EmployeeList";
// import EmployeeForm from "./pages/employees/EmployeeForm";

// function App() {
//   return (
//     <BrowserRouter>

//       <Routes>

//         {/* Main Layout */}
//         <Route element={<MainLayout />}>

//           {/* Dashboard */}
//           <Route path="/" element={<Dashboard />} />

//           {/* Companies */}
//           <Route
//             path="/companies"
//             element={<CompanyList />}
//           />

//           <Route
//             path="/companies/create"
//             element={<CompanyForm />}
//           />

//           <Route
//             path="/companies/:id/edit"
//             element={<CompanyForm />}
//           />

//           {/* Branches */}
//           <Route
//             path="/branches"
//             element={<BranchList />}
//           />

//           <Route
//             path="/branches/create"
//             element={<BranchForm />}
//           />

//           <Route
//             path="/branches/:id/edit"
//             element={<BranchForm />}
//           />

//           {/* Employees */}
//         <Route path="/employees" element={<EmployeeList />} />
// <Route path="/employees/create" element={<EmployeeForm />} />
// <Route path="/employees/edit/:id" element={<EmployeeForm />} />

//         </Route>

//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;












import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";

import CompanyList from "./pages/companies/CompanyList";
import CompanyForm from "./pages/companies/CompanyForm";
import CompanyEdit from "./pages/companies/CompanyEdit";

import BranchList from "./pages/branches/BranchList";
import BranchForm from "./pages/branches/BranchForm";

import EmployeeList from "./pages/employees/EmployeeList";
import EmployeeForm from "./pages/employees/EmployeeForm";


import DepartmentList from "./pages/departments/DepartmentList";
import DepartmentForm from "./pages/departments/DepartmentForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= DASHBOARD ================= */}

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />


        {/* ================= COMPANIES ================= */}

        <Route
          path="/companies"
          element={<CompanyList />}
        />

        {/* Create Company */}
        <Route
          path="/companies/create"
          element={<CompanyForm />}
        />

        {/* Edit Company */}
        <Route
          path="/companies/:id/edit"
          element={<CompanyEdit />}
        />


        {/* ================= BRANCHES ================= */}

        <Route
          path="/branches"
          element={<BranchList />}
        />

        {/* Create Branch */}
        <Route
          path="/branches/create"
          element={<BranchForm />}
        />

        {/* Edit Branch */}
        <Route
          path="/branches/:id/edit"
          element={<BranchForm />}
        />


        {/* ================= EMPLOYEES ================= */}

        <Route
          path="/employees"
          element={<EmployeeList />}
        />

        {/* Create Employee */}
        <Route
          path="/employees/create"
          element={<EmployeeForm />}
        />

        {/* Edit Employee */}
        <Route
          path="/employees/edit/:id"
          element={<EmployeeForm />}
        />


        {/* ================= DEPARTMENTS ================= */}

<Route
  path="/departments"
  element={<DepartmentList />}
/>

<Route
  path="/departments/create"
  element={<DepartmentForm />}
/>

<Route
  path="/departments/:id/edit"
  element={<DepartmentForm />}
/>


        {/* ================= FALLBACK ================= */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;