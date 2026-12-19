import { useQuery } from "@tanstack/react-query";
import { get, type Post } from "../posts/get-posts";
import PostCard from "../posts/PostCard";

export default function Home() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: () => get("/posts"),
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>{error.message}</p>;

  const posts: Post[] = data?.posts ?? [];

  return (
    <div className="container mx-auto min-h-screen max-w-xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Home</h1>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
}