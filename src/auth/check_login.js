export function isLoggedIn() {
  return localStorage.getItem("isLogin") === "true";
}

export function login() {
  localStorage.setItem("isLogin", "true");
}

export function logout() {
  localStorage.removeItem("isLogin");
}