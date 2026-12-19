import axios from "axios";

export async function addPost(formData:FormData) {
    const token = localStorage.getItem('userToken')
    if (!token) throw new Error('login first')

    const {data}= await axios.post(`https://route-posts.routemisr.com/posts`,formData,{
         headers: {
                Authorization: `Bearer ${token}`,
            },

    })
    return data
}