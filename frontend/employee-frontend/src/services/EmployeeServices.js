import axios from "../utils/axiosConfig";

// ✅ NO pagination (backend returns List)
export const listEmployees = () => {
  return axios.get("/employees");
};

export const createEmployee = (employee) => {
  return axios.post("/employees", employee);
};

export const getEmployee = (employeeId) => {
  return axios.get(`/employees/${employeeId}`);
};

export const updateEmployee = (employeeId, employee) => {
  return axios.put(`/employees/${employeeId}`, employee);
};

export const deleteEmployee = (employeeId) => {
  return axios.delete(`/employees/${employeeId}`);
};

export const searchEmployee = (keyword) => {
  return axios.get(`/employees/search?keyword=${keyword}`);
};

export const getEmployeesPage = (page, size) => {
  return axios.get(`/employees/page?page=${page}&size=${size}`);
};