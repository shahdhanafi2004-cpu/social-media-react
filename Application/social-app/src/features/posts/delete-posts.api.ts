import axios from "axios";

export async function deletePost(id: string) {
    const token = localStorage.getItem('userToken')
    if (!token) throw new Error('Please login first')

    const { data } = await axios.delete(
        `https://route-posts.routemisr.com/posts/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    )

    return data
}