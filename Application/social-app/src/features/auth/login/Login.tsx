import axios from "axios";
import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { signIn } from "../apis/login.api";

const inputTheme = {
    field: { input: { colors: { gray: "!bg-slate-50 !text-gray-900" } } },
};

type LoginData = { email: string; password: string };

export default function Login() {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<LoginData>({
        defaultValues: { email: "", password: "" },
    });

    async function onSubmit(data: LoginData) {
        console.log("LOGIN CLICKED", data);
        try {
            const res = await signIn(data);
            console.log("RESPONSE", res);

            const token = res.token ?? res.data?.token;
            if (!token) throw new Error("No token in response");

            localStorage.setItem("userToken", token);
            navigate("/feed", { replace: true });
        } catch (err) {
            const message = axios.isAxiosError(err)
                ? err.response?.data?.message ?? err.message
                : err instanceof Error
                ? err.message
                : "Login failed";
            setError("root", { message });
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-2">
            <div>
                <Label color="black" htmlFor="loginEmail">Email:</Label>
                <TextInput theme={inputTheme} id="loginEmail" type="email" shadow
                    {...register("email", { required: true })} />
            </div>

            <div>
                <Label color="black" htmlFor="loginPassword">Password:</Label>
                <TextInput theme={inputTheme} id="loginPassword" type="password" shadow
                    {...register("password", { required: true })} />
            </div>

            {errors.root && <p className="text-sm text-red-600">{errors.root.message}</p>}

            <Button className="!bg-slate-700 my-3" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Logging in..." : "Login"}
            </Button>
        </form>
    );
}