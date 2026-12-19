import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addComment } from "../api/create-comment.api";

export default function CreateComment({ id }: { id: string }) {
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (formData: FormData) => addComment(id, formData),
    onSuccess: () => {
      setContent("");
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
  });

  function handleSend() {
    if (!content.trim() || isPending) return;
    const formData = new FormData();
    formData.append("content", content.trim());
    mutate(formData);
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Add a comment..."
          className="flex-1 rounded-full border px-4 py-2 text-sm outline-none"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={isPending || !content.trim()}
          className="text-sm font-semibold text-blue-700 disabled:opacity-50"
        >
          {isPending ? "Sending..." : "Send"}
        </button>
      </div>
      {isError && <p className="mt-1 text-sm text-red-600">{error.message}</p>}
    </div>
  );
}