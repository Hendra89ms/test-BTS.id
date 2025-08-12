import { useMutation, UseMutationResult } from "@tanstack/react-query";
import axios, { AxiosResponse } from "axios";

const API = `${process.env.REACT_APP_ENDPOINT}/auth`;

// Interface untuk body register dan login (sesuaikan dengan field sebenarnya)
interface AuthBody {
    email: string;
    password: string;
    // tambahkan field lain jika ada, misal: name?: string;
}

// Interface untuk response API (sesuaikan dengan response sebenarnya)
interface AuthResponse {
    token: string;
    user: {
        id: string;
        email: string;
        // field user lain jika ada
    };
}

// Interface untuk fungsi callback success dan error
interface Callbacks<T> {
    onSuccess?: (data: T) => void;
    onError?: (error: unknown) => void;
}

export const useRegister = ({
    onSuccess,
    onError,
}: Callbacks<AuthResponse>): UseMutationResult<AuthResponse, unknown, AuthBody> => {
    const postData = async (body: AuthBody): Promise<AuthResponse> => {
        try {
            const res: AxiosResponse<AuthResponse> = await axios.post(`${API}/register`, body);
            return res.data;
        } catch (error) {
            console.log("ERR: ", error);
            throw error;
        }
    };

    return useMutation<AuthResponse, unknown, AuthBody>({
        mutationFn: postData,
        onSuccess,
        onError,
    });
};

export const useLogin = ({
    onSuccess,
    onError,
}: Callbacks<AuthResponse>): UseMutationResult<AuthResponse, unknown, AuthBody> => {
    const postData = async (body: AuthBody): Promise<AuthResponse> => {
        try {
            const res: AxiosResponse<AuthResponse> = await axios.post(`${API}/login`, body);
            return res.data;
        } catch (error) {
            console.log("ERR: ", error);
            throw error;
        }
    };

    return useMutation<AuthResponse, unknown, AuthBody>({
        mutationFn: postData,
        onSuccess,
        onError,
    });
};

export const useLogOut = ({
    onSuccess,
    onError,
}: Callbacks<void>): UseMutationResult<void, unknown, void> => {
    const logOut = async (): Promise<void> => {
        try {
            const res = await axios.delete(`${API}/logout`);
            return res.data;
        } catch (error) {
            console.log("ERR: ", error);
            throw error;
        }
    };

    return useMutation<void, unknown, void>({
        mutationFn: logOut,
        onSuccess,
        onError,
    });
};
