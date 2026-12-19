import { Button, Label, Select, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { IoMdPersonAdd } from "react-icons/io";
import { FiLoader } from "react-icons/fi";
import * as z from 'zod'
import { zodResolver } from "@hookform/resolvers/zod";
import { signUp } from "../apis/register.api";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
const inputTheme = {
    field: { input: { colors: { gray: "!bg-slate-50 !text-gray-900" } } },
};
const selectTheme = {
    field: { select: { colors: { gray: "!bg-slate-50 !text-gray-900" } } },
};

export type RegisterData = {
    name: string;
    email: string;
    dateOfBirth: string;
    password: string;
    rePassword: string;
    gender: "female" | "male";
};

const registSchema = z.object({
    name: z.string().nonempty('this is required').min(3).max(10),
    email: z.string().nonempty('this is required').email(),
    password: z.string().nonempty('this is required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/),
    rePassword: z.string().nonempty('this is required'),
    dateOfBirth: z.string().nonempty('this is required').refine((data) => {
        const myYear = new Date(data).getFullYear();
        const thisYear = new Date().getFullYear();
        return thisYear - myYear > 10

    }, { error: 'age do not match' }),
    gender: z.enum(['female', 'male'])



}).refine((data) => data.password === data.rePassword, { error: 'password & repassword do not match', path: ['rePassword'] })



export default function RegisterCom({ onSuccess }: { onSuccess: () => void }) {
    const [isLoading, setLoading] = useState(false)
    const { register, handleSubmit, formState: { errors } } = useForm<RegisterData>({
        resolver: zodResolver(registSchema),
        defaultValues: {
            name: "",
            email: "",
            dateOfBirth: "",
            gender: "female",
            password: "",
            rePassword: "",
        },
    });

    async function onSubmit(data: RegisterData) {
        setLoading(true);
        try {
            const payload = await signUp(data);
            if (payload.success) {
                toast.success("Account created successfully");
                onSuccess();
            }
        } catch (error: any) {
            toast.error(error?.response?.data?.message ?? "Something went wrong");
        } finally {
            setLoading(false);
        }
    }




    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-2">
            <div>
                <Label color="black" htmlFor="name">Name:</Label>
                <TextInput icon={IoMdPersonAdd} theme={inputTheme} id="name" type="text" shadow {...register("name")} />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
            </div>

            <div>
                <Label color="black" htmlFor="email">Email:</Label>
                <TextInput theme={inputTheme} id="email" type="email" shadow {...register("email")} />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
            </div>

            <div>
                <Label color="black" htmlFor="password">Password:</Label>
                <TextInput theme={inputTheme} id="password" type="password" shadow {...register("password")} />
                {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>}
            </div>

            <div>
                <Label color="black" htmlFor="rePassword">Repeat password:</Label>
                <TextInput theme={inputTheme} id="rePassword" type="password" shadow {...register("rePassword")} />
                {errors.rePassword && <p className="text-red-600 text-sm mt-1">{errors.rePassword.message}</p>}
            </div>

            <div>
                <Label color="black" htmlFor="dateOfBirth">Date of birth:</Label>
                <TextInput theme={inputTheme} id="dateOfBirth" type="date" shadow {...register("dateOfBirth")} />
                {errors.dateOfBirth && <p className="text-red-600 text-sm mt-1">{errors.dateOfBirth.message}</p>}
            </div>

            <div>
                <Label color="black" htmlFor="gender">Gender:</Label>
                <Select theme={selectTheme} id="gender" {...register("gender")}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </Select>
                {errors.gender && <p className="text-red-600 text-sm mt-1">{errors.gender.message}</p>}
            </div>

            <Button className="!bg-slate-700 my-3" type="submit">{isLoading ? <FiLoader /> : 'Register'}</Button>
        </form>
    );
}