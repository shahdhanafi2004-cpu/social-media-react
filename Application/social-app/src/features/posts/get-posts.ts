const BASE = 'https://route-posts.routemisr.com';

export type User = { _id: string; name: string; photo?: string };
export type Post = { _id: string; id?: string; body?: string; image?: string; user: User };
export type Comment = { _id: string; content: string; commentCreator: User };

export async function get(path: string) {
  const res = await fetch(BASE + path, {
    headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
  });
const json = await res.json();
if (!res.ok) throw new Error(`${res.status}: ${json.message ?? json.error}`);
  console.log(path, json); 
  return json.data ?? json;
}