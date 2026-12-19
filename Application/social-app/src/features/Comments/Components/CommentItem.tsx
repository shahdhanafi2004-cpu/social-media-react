import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DecodeFunction } from "../../../utilities/decode-fun";
import { deleteComment } from "../api/delete-comment.api";

export interface Comment {
  _id: string;
  content: string;
  post?: string;
  commentCreator?: { _id?: string; name: string };
}

export default function CommentItem({ comment, postId }: { comment: Comment ;postId: string;}) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: () => deleteComment(comment.post!, comment._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
  });

  const isOwner = comment.commentCreator?._id === DecodeFunction();

  return (
    <div className="my-2 flex items-start justify-between rounded bg-gray-100 p-2 text-sm">
      <div>
        <p className="font-semibold">{comment.commentCreator?.name}</p>
        <p>{comment.content}</p>
      </div>

      {isOwner && (
        <button
          onClick={() => mutate()}
          disabled={isPending}
          className="text-xs text-red-600 hover:underline disabled:opacity-50"
        >
          {isPending ? "Deleting..." : "Delete"}
        </button>
      )}
    </div>
  );
}