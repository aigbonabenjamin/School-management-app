import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import StudentPage from "./components/StudentPage";
import AdminPage from "./components/AdminPage";
import './index.css';

export default function SchoolApp() {
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <header className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold">School Management Portal</h1>
        <nav>
          <Link to="/" className="mr-4 text-blue-600 hover:underline">Home</Link>
          <Link to="/student" className="mr-4 text-blue-600 hover:underline">Student</Link>
          <Link to="/admin" className="text-blue-600 hover:underline">Admin</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={
          <div>
            <h2 className="text-2xl font-semibold mb-4">Welcome to the School Management Portal</h2>
            <p>Select a page from the navigation above.</p>
          </div>
        } />
        <Route path="/student" element={<StudentPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </div>
  );
}
