import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { timeAgo } from "../../utilities/time-ago";
import CreateComment from "../Comments/Components/CreateComment";
import type { Post } from "./interfaces/post.interface";
import CommentItem, { type Comment } from "../Comments/Components/CommentItem";
import { getAllComments } from "../Comments/api/get-comment.api";
import { Link,useNavigate } from "react-router-dom";
import { DecodeFunction } from "../../utilities/decode-fun";
import DropDownCom from "../Comments/Components/DropDown";
import { LikePosts } from "../posts/post-like.pi";

export default function FeedItem({ feed }: { feed: Post }) {
  const [commentOpen, setOpen] = useState(false);
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["comments", "all", feed._id],
    queryFn: () => getAllComments(feed._id),
    enabled: commentOpen,
  });
  

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
  mutationFn: LikePosts,
  onSuccess: (res) => {
    console.log(res); 
    queryClient.invalidateQueries({ queryKey: ["posts"] });
    queryClient.invalidateQueries({ queryKey: ["userPosts"] });
  },
  
});

  function LikePostFn(){
    mutate(feed._id)
  }
 

  function navigateToprofile(){
    navigate(`/profile/${feed.user._id}`)
  }




  const comments: Comment[] = data ?? [];
  const commentsCount = data ? data.length : feed.commentsCount ?? 0;
  const likesCount = feed.likesCount ?? feed.likes?.length ?? 0;
  const actionBtn =
    "flex w-full items-center justify-center space-x-1.5 rounded p-2 transition-colors duration-150 hover:bg-gray-100 dark:hover:bg-gray-700";

  return (
    <div className="w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="p-4">
        {/* Post Header */}
        <div className="mb-3 flex items-start justify-between">
          <div onClick={navigateToprofile} className="flex items-center space-x-3">
            <img
              className="h-12 w-12 flex-shrink-0 rounded-full object-cover"
              src={feed.user.photo}
              alt={feed.user.name}
            />
            <div className="min-w-0 text-sm">
              <a
                href="#"
                className="font-semibold text-gray-900 hover:text-blue-700 hover:underline dark:text-gray-100 dark:hover:text-blue-400"
              >
                {feed.user.name}
              </a>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {timeAgo(feed.createdAt)}
              </p>
            </div>
          </div>
          

          {feed?.user?._id===DecodeFunction()&&

         <DropDownCom postId={feed._id} />}
        </div>


        
        

        {/* Post Content */}
        <div className="mb-3 break-words text-sm text-gray-900 dark:text-gray-100">
          <Link to={`/posts/${feed._id}`}>
            <p>{feed.body}</p>
          </Link>
        </div>


        {feed.image && (
          <div className="-mx-4 mb-3 overflow-hidden sm:mx-0 sm:rounded-lg">
            <img src={feed.image} alt="Post media" className="w-full object-cover" />
          </div>
        )}

        {/* Engagement Stats */}
        <div className="mb-2 flex items-center justify-end text-xs text-gray-500 dark:text-gray-400">
          <span
            className="cursor-pointer hover:text-blue-600 hover:underline"
            onClick={() => setOpen(!commentOpen)}
          >
            {commentsCount} comments
          </span>
        </div>
        {/* Action Bar */}
        <div  className="flex justify-around border-t border-gray-200 pt-2 text-sm font-medium text-gray-600 dark:border-gray-700 dark:text-gray-300">
          <button onClick={LikePostFn}  disabled={isPending} aria-label="Like" className={actionBtn}>
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            <span>Like</span>
            <span>({likesCount})</span>
          </button>

          <button aria-label="Comment" className={actionBtn} onClick={() => setOpen(!commentOpen)}>
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
            </svg>
            <span>Comment</span>
          </button>

          <button aria-label="Repost" className={actionBtn}>
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6,14V9A6,6,0,0,1,16.89,5.54" />
              <path d="M18,10v5A6,6,0,0,1,7.11,18.46" />
              <polyline points="8 12 6 14 4 12" />
              <polyline points="16 12 18 10 20 12" />
            </svg>
            <span>Repost</span>
          </button>

          <button aria-label="Send" className={actionBtn}>
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
            <span>Send</span>
          </button>
        </div>

        {/* Comments section */}
        {commentOpen && (
          <div className="mt-3">
            <CreateComment id={feed._id} />
                {isLoading && <p className="text-sm">Loading...</p>}
                {isError && <p className="text-sm text-red-600">Failed to load comments</p>}
                {comments.map((c: Comment) => (
              <CommentItem key={c._id} comment={c} postId={feed._id} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}