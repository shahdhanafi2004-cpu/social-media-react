import axios from 'axios'
import type { Post } from '../feed/interfaces/post.interface'
export async function getUserPosts(id: string): Promise<{ data: { posts: Post[] } }> {
    const token = localStorage.getItem('userToken')
    if (!token) throw new Error('login first')

    const { data } = await axios.get(
        `https://route-posts.routemisr.com/users/${id}/posts`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    )

    return data
}