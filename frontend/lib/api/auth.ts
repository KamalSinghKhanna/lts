import { api } from "./client";

export const loginUser = async (email: string, password: string) => {
  const res = await api.post("/auth/login", { email, password });
  console.log(res, "Response from loginUser");
  localStorage.setItem("accessToken", res.data.data.accessToken);
  return res.data;
};

export const registerUser = async (name: string, email: string, password: string) => {
  const res = await api.post("/auth/register", { name, email, password });
  localStorage.setItem("accessToken", res.data.data.accessToken);
  return res.data;
};

export const logoutUser = async () => {
  await api.post("/auth/logout");
  localStorage.removeItem("accessToken");
};


export async function refreshUser() {
  const res = await api.post("/auth/refresh", { withCredentials: true });
  return res.data;
}