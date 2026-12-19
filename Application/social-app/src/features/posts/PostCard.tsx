import { Card } from "flowbite-react";
import { Link } from "react-router-dom";
import type { Post } from "./get-posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Card className="mb-4">
      <div className="flex items-center gap-2">
        <img src={post.user?.photo} alt="" className="h-10 w-10 rounded-full" />
        <span className="font-semibold text-light">{post.user?.name}</span>
      </div>
      {post.body && <p className="text-white">{post.body}</p>}
      {post.image && <img src={post.image} alt="" className="rounded-lg" />}
       <Link to={`/posts/${post._id ?? post.id}`} className="text-blue-600">        View post and comments
      </Link>
    </Card>
  );
}