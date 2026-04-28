import React, { useEffect, useState } from "react";
import { deleteEmployee, searchEmployee, getEmployeesPage } from "../services/EmployeeServices";
import { useNavigate } from "react-router-dom";
import { getUserRole } from "../utils/AuthUtils";

function ListEmployee() {
  const [employees, setEmployees] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const navigator = useNavigate();
  const role = getUserRole();

  // ✅ Load data when page changes
  useEffect(() => {
    getAllEmployees();
  }, [page]);

  function getAllEmployees() {
    setLoading(true);

    getEmployeesPage(page, 5)
      .then((response) => {
        setEmployees(response.data.content);
        setTotalPages(response.data.totalPages);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }

  // 🔍 SEARCH FUNCTION
  function handleSearch() {
    if (!keyword.trim()) {
      getAllEmployees();
      return;
    }

    setLoading(true);

    searchEmployee(keyword)
      .then((response) => {
        setEmployees(response.data);
        setTotalPages(1); // disable pagination when searching
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }

  function addNewEmployee() {
    navigator("/add-employee");
  }

  function updateEmployee(id) {
    navigator(`/edit-employee/${id}`);
  }

  function removeEmployee(id) {
    if (window.confirm("Delete this employee?")) {
      deleteEmployee(id)
        .then(() => getAllEmployees())
        .catch((error) => console.error(error));
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Employee List</h2>
      

      {/* 🔍 SEARCH BAR (FIXED) */}
      <div className="row mb-3">
        <div className="col-md-8">
          <input
            type="text"
            placeholder="Search by first name"
            className="form-control"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
        </div>

        <div className="col-md-4">
          <button
            className="btn btn-primary w-100"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>
      </div>

     

      {/* ➕ ADD BUTTON */}
      {role === "ROLE_ADMIN" && (
        <button className="btn btn-success mb-3" onClick={addNewEmployee}>
          Add Employee
        </button>
      )}

      {loading && <p>Loading...</p>}

      {/* 📋 TABLE */}
      <table className="table table-bordered text-center">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.firstName}</td>
                <td>{emp.lastName}</td>
                <td>{emp.email}</td>
                <td>
                  {role === "ROLE_ADMIN" && (
                    <>
                      <button
                        className="btn btn-success"
                        onClick={() => updateEmployee(emp.id)}
                      >
                        Update
                      </button>
                      <button
                        className="btn btn-danger ms-2"
                        onClick={() => removeEmployee(emp.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No Employees Found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 📄 PAGINATION */}
      <div className="d-flex justify-content-center mt-3">
        <button
          className="btn btn-secondary"
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span className="mx-3">Page {page + 1}</span>

        <button
          className="btn btn-secondary"
          disabled={page === totalPages - 1}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ListEmployee;