import axios from "axios";
import type { LikeResponse } from "./like.interface";

export async function LikePosts(id:string):Promise<LikeResponse> {
    const token = localStorage.getItem('userToken')
    if (!token) throw new Error('login first')

    const {data}= await axios.put(`https://route-posts.routemisr.com/posts/${id}/like`,null,{
         headers: {
                Authorization: `Bearer ${token}`,
            },

    })
    return data
}