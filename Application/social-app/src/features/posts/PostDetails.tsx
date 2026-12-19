import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { get, type Comment } from "./get-posts";
import PostCard from "./PostCard";

export default function PostDetails() {
  const { id } = useParams();

  const post = useQuery({
    queryKey: ["post", id],
    queryFn: () => get(`/posts/${id}`),
  });
  const comments = useQuery({
    queryKey: ["comments", id],
    queryFn: () => get(`/posts/${id}/comments`),
  });

  if (post.isLoading) return <p>Loading post...</p>;
  if (post.error) return <p>{post.error.message}</p>;

  const list: Comment[] = comments.data?.comments ?? [];
  return (
    <div className="mx-auto max-w-xl p-4">
      <PostCard post={post.data?.post ?? post.data} />
      <h2 className="mb-2 font-bold">Comments</h2>
      {comments.isLoading && <p>Loading comments...</p>}
      {comments.error && <p>{comments.error.message}</p>}
      {comments.isSuccess && list.length === 0 && <p>No comments yet.</p>}
      {list.map((c) => (
        <div key={c._id} className="mb-2 rounded-lg border p-3">
          <p className="font-semibold">{c.commentCreator?.name}</p>
          <p>{c.content}</p>
        </div>
      ))}
    </div>
  );
}