import React from 'react'
import { useState, useEffect } from "react";
import API from "../api";

const EmployeeForm = ({ fetchEmployees, selectedEmployee, setSelectedEmployee }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    status: "Active",
  });

  useEffect(() => {
    if (selectedEmployee) setFormData(selectedEmployee);
    else
      setFormData({ name: "", email: "", phone: "", department: "", status: "Active" });
  }, [selectedEmployee]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedEmployee) {
        await API.put(`/employee/${selectedEmployee._id}`, formData);
      } else {
        await API.post("/employee", formData);
      }
      setFormData({ name: "", email: "", phone: "", department: "", status: "Active" });
      setSelectedEmployee(null);
      fetchEmployees();
    } catch (err) {
      console.log("Error saving employee:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
        className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
        className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        required
        className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
        required
        className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option>Active</option>
        <option>Inactive</option>
      </select>
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        {selectedEmployee ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
};

export default EmployeeForm;
