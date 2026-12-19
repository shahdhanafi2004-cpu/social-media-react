import { useQuery } from "@tanstack/react-query";
import { getPosts } from "./apis/get-posts.api";
import type { Post } from "./interfaces/post.interface";
import FeedItem from "./FeedItem";
import CreatePost from "../posts/CreatePost";
import SideBar from "../../components/SideBar";

export default function Feed() {
  const { data: posts, isLoading, isError, error } = useQuery({
    queryKey: ["feed"],
    queryFn: getPosts,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchInterval: 10000,
    select: (res) => res.data?.posts,
    retry: false,
  });

  function renderPosts() {
    if (isLoading) return <p>Loading...</p>;
    if (isError) return <p>{error.message}</p>;
    if (!posts?.length) return <p>No posts yet</p>;

    return posts.map((post: Post) => <FeedItem key={post._id} feed={post} />);
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 p-4 md:grid-cols-[230px_minmax(0,1fr)] lg:grid-cols-[230px_minmax(0,1fr)_230px]">
      <div className="md:sticky md:top-20 md:self-start">
        <SideBar />
      </div>

      <main className="mx-auto flex w-full max-w-xl flex-col gap-4">
        <CreatePost />
        {renderPosts()}
      </main>
    </div>
  );
}