const BASE_URL = "https://route-posts.routemisr.com";

export async function getComment(postId: string, page = 1, limit = 10) {
  const res = await fetch(
    `${BASE_URL}/posts/${postId}/comments?page=${page}&limit=${limit}`,
    {
      headers: {  Authorization: 
        
        `Bearer ${localStorage.getItem("userToken") ?? ""}` },
    }
  );
  if (!res.ok) throw new Error("Failed to fetch comments");
  return res.json();
}
export async function getAllComments(postId: string) {
  const limit = 10;
  let page = 1;
  const all = [];

  while (true) {
    const res = await getComment(postId, page, limit);
    const comments = res?.data?.comments ?? [];
    all.push(...comments);

    if (comments.length < limit) break; // دي آخر صفحة
    page++;
  }

  return all;
}