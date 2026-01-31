import React, { useState, useEffect } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import API from "../api";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [search, setSearch] = useState("");

  // Fetch employees from backend
 const fetchEmployees = async () => {
  console.log("Token in localStorage:", localStorage.getItem("token"));
  try {
    const res = await API.get(`/employee?search=${search}`);
    setEmployees(res.data);
  } catch (err) {
    console.log("Error fetching employees:", err);
  }
};

  useEffect(() => {
    fetchEmployees();
  }, [search]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center">Dashboard</h2>

      {/* Employee Form */}
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md mb-6">
        <EmployeeForm
          fetchEmployees={fetchEmployees}
          selectedEmployee={selectedEmployee}
          setSelectedEmployee={setSelectedEmployee}
        />
      </div>

      {/* Search Input */}
      <div className="max-w-4xl mx-auto mb-4">
        <input
          type="text"
          placeholder="Search by name, email or department"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Employee List */}
      <div className="max-w-4xl mx-auto">
        <EmployeeList
          employees={employees}
          fetchEmployees={fetchEmployees}
          setSelectedEmployee={setSelectedEmployee}
        />
      </div>
    </div>
  );
};

export default Dashboard;
