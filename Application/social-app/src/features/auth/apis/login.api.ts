import axios from "axios";

export type SignInData = { email: string; password: string };
export type SignInResponse = {
    message: string;
    token?: string;
    data?: { token: string };
};

export async function signIn(data: SignInData) {
    const res = await axios.post<SignInResponse>(
        "https://route-posts.routemisr.com/users/signin",
        data
    );
    return res.data;
}