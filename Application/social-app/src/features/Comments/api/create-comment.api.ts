const BASE_URL = "https://route-posts.routemisr.com";

export async function addComment(id: string, formData: FormData) {
  const res = await fetch(`${BASE_URL}/posts/${id}/comments`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken") ?? ""}`,
    },
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to add comment");
  return res.json();
}