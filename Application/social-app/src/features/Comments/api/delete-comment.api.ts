const BASE_URL = "https://route-posts.routemisr.com";
export async function deleteComment(postId: string, commentId: string) {
  const res = await fetch(`${BASE_URL}/posts/${postId}/comments/${commentId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken") ?? ""}`,
    },
  });
  if (!res.ok) throw new Error("Failed to delete comment");
  return res.json();
}