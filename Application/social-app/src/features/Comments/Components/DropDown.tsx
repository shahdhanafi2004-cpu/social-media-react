import { useState } from 'react'
import { Ellipsis, Pencil, Trash2 } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { deletePost } from '../../posts/delete-posts.api'

export default function DropDownCom({ postId }: { postId: string }) {
    const [open, setOpen] = useState(false)
    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: deletePost,
        onSuccess: () => {
            toast.success('Post deleted')
            queryClient.invalidateQueries({ queryKey: ['feed'] })
            queryClient.removeQueries({ queryKey: ["post", postId] })
        },
        onError: (err: any) => toast.error(err?.response?.data?.message || 'Something went wrong'),
    })

    function deletePostFun() {
        mutate(postId)
        setOpen(false)
    }

    return (
        <div className="relative">
            <button type="button" onClick={() => setOpen(!open)} className="rounded-full p-2 text-gray-500 hover:bg-gray-100">
                <Ellipsis size={20} />
            </button>

            {open && (
                <div className="absolute right-0 z-10 mt-1 w-36 rounded-md border border-gray-200 bg-white p-1 shadow-lg">
                    <button type="button" onClick={() => setOpen(false)} className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <Pencil size={16} /> Edit
                    </button>
                    <button type="button" disabled={isPending} onClick={deletePostFun} className="flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                        <Trash2 size={16} /> Delete
                    </button>
                </div>
            )}
        </div>
    )
}