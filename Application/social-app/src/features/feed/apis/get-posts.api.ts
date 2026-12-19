import axios from "axios";
import type { PostsRes } from "../interfaces/post.interface";

const BASE_URL = "https://route-posts.routemisr.com";

export async function getPosts(): Promise<PostsRes> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("login first");

  const { data } = await axios.get(`${BASE_URL}/posts`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return data;
}