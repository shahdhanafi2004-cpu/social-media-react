import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getNotifications } from './notifications.api'
import { timeAgo } from '../../utilities/time-ago'
import { useNavigate } from 'react-router-dom'



const TYPE_TEXT: Record<string, string> = {
  comment_post: 'commented on your post',
  like_post: 'liked your post',
}
  
export default function Notifications() {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [unreadOnly, setUnreadOnly] = useState(false)

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ['notifications', page, unreadOnly],
    queryFn: () => getNotifications(page, unreadOnly),
    select: (res) => res?.data,
    retry: false,
    placeholderData: (prev) => prev,
  })

  console.log(data) 

  const notifications: any[] = data?.notifications ?? []
  const totalPages = data?.meta?.numberOfPages ?? data?.pagination?.numberOfPages ?? 1

console.log(JSON.stringify(notifications[0], null, 2)) 
  function openNotification(n: any) {
  console.log(JSON.stringify(n, null, 2))
  const postId = n.entityId ?? n.entity?._id ?? n.post?._id
  console.log('postId =', postId)
  if (postId) navigate(`/posts/${postId}`)
}

  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Notifications</h2>

        <div className="flex gap-2 text-sm">
          <button
            onClick={() => { setUnreadOnly(false); setPage(1) }}
            className={`rounded-full px-3 py-1 ${!unreadOnly ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            All
          </button>
          <button
            onClick={() => { setUnreadOnly(true); setPage(1) }}
            className={`rounded-full px-3 py-1 ${unreadOnly ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Unread
          </button>
        </div>
      </div>

      {isLoading && <p>Loading...</p>}
      {isError && <p className="text-red-600">{(error as Error).message}</p>}
      {!isLoading && notifications.length === 0 && (
        <p className="text-center text-gray-500">No notifications</p>
      )}

      <ul className="flex flex-col gap-2">
        {notifications.map((n) => (
          <li
            key={n._id}
            onClick={() => openNotification(n)}
            className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 ${
              n.isRead ? 'border-gray-200 bg-white' : 'border-blue-200 bg-blue-50'
            }`}
          >
            <img
              src={n.actor?.photo || undefined}
              alt={n.actor?.name}
              className="h-10 w-10 flex-shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 text-sm">
              <p className="text-gray-900">
                <span className="font-semibold">{n.actor?.name}</span>{' '}
               {TYPE_TEXT[n.type] ?? n.type}
              </p>
              <p className="text-xs text-gray-500">{timeAgo(n.createdAt)}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-center gap-3 text-sm">
        <button
          disabled={page === 1 || isFetching}
          onClick={() => setPage((p) => p - 1)}
          className="rounded bg-gray-200 px-3 py-1 disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          {page} / {totalPages}
        </span>
        <button
          disabled={page >= totalPages || isFetching}
          onClick={() => setPage((p) => p + 1)}
          className="rounded bg-gray-200 px-3 py-1 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  )
}
