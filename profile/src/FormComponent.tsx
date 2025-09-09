import React, { useState, useEffect } from "react";

type FormData = {
  id?: number;   // will come from backend
  name: string;
  age: number;
  email: string;
  phone: string;
  gender: string;
  dob: string;
  isStudent: boolean;
  salary: number; 
};

const FormComponent: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: 0,
    email: "",
    phone: "",
    gender: "",
    dob: "",
    isStudent: false,
    salary: 0,
  });

  const [entries, setEntries] = useState<FormData[]>([]); // store DB records

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : type === "number" ? Number(value) : value,
    });
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5013/api/form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Form submitted successfully!");
        fetchEntries(); // refresh table after submit
      } else {
        alert("Failed to submit form!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error submitting form");
    }
  };

  // Fetch database entries
  const fetchEntries = async () => {
    try {
      const res = await fetch("http://localhost:5013/api/form");
      if (res.ok) {
        const data = await res.json();
        setEntries(data);
      }
    } catch (error) {
      console.error("Error fetching entries:", error);
    }
  };

  // Load entries on page load
  useEffect(() => {
    fetchEntries();
  }, []);

  return (
    <div style={{ margin: "40px auto", width: "700px" }}>
      <h2>User Form</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <label>
          Name:
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </label>

        <label>
          Age:
          <input type="number" name="age" value={formData.age} onChange={handleChange} />
        </label>

        <label>
          Email:
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </label>

        <label>
          Phone:
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
        </label>

        <label>
          Gender:
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">--Select--</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </label>

        <label>
          Date of Birth:
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
        </label>

        <label>
          Student:
          <input type="checkbox" name="isStudent" checked={formData.isStudent} onChange={handleChange} />
        </label>

        <label>
          Salary:
          <input type="number" name="salary" value={formData.salary} onChange={handleChange} />
        </label>

        <button type="submit" style={{ padding: "10px", background: "#007acc", color: "white", border: "none", borderRadius: "5px" }}>
          Submit
        </button>
      </form>

      {/* Table of database entries */}
      <h2 style={{ marginTop: "30px" }}>Database Entries</h2>
      <table border={1} cellPadding={5} style={{ width: "100%", marginTop: "10px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Age</th><th>Email</th><th>Phone</th>
            <th>Gender</th><th>DOB</th><th>Student</th><th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.id}</td>
              <td>{entry.name}</td>
              <td>{entry.age}</td>
              <td>{entry.email}</td>
              <td>{entry.phone}</td>
              <td>{entry.gender}</td>
              <td>{entry.dob}</td>
              <td>{entry.isStudent ? "Yes" : "No"}</td>
              <td>{entry.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FormComponent;
