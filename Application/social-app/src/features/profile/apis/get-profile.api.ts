import axios from 'axios'
import type { ProfileRes } from '../interfaces/profile.interface'

export async function getProfile(id?: string): Promise<ProfileRes> {
    const token = localStorage.getItem('userToken')
    if (!token) throw new Error('login first')

    const path = id ? `${id}/profile` : 'profile-data'

    const { data } = await axios.get(
        `https://route-posts.routemisr.com/users/${path}`,
        { headers: { Authorization: `Bearer ${token}` } }
    )

    return data
}