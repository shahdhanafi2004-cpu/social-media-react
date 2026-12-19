import axios from 'axios'

export async function getNotifications(page = 1, unread = false, limit = 10) {
  const token = localStorage.getItem('userToken')

  const { data } = await axios.get(
    'https://route-posts.routemisr.com/notifications',

    {params: { unread, page, limit },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  return data
}