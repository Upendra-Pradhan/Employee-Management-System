import jwtDecode from "jwt-decode";

export function getUserRole() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    return decoded.role; // matches the "role" claim you set in JwtUtil
  } catch (error) {
    console.error("Invalid token", error);
    return null;
  }
}
