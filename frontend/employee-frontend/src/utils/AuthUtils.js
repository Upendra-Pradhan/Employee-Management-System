// Get user role from localStorage
export function getUserRole() {
  return localStorage.getItem("role");
}

// Check if user is logged in
export function isAuthenticated() {
  return !!localStorage.getItem("token");
}

// Logout function
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
}