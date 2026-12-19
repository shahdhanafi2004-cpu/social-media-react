import { jwtDecode } from "jwt-decode";

type DecodeType = {
  user: string;
};

export function DecodeFunction(): string | null {
  const token = localStorage.getItem("userToken");
  if (!token) return null;

  try {
    return jwtDecode<DecodeType>(token).user;
  } catch {
    return null;
  }
}