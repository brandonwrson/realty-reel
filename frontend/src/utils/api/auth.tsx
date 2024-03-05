import { API_BASE_URL } from "./api";
import axios from "axios";

const apiService = axios.create({
    baseURL: API_BASE_URL,
});

export const signin = async (provider: string) => {
    try {
        console.log("Signin In");
        const response = await apiService.get(`/api/auth/${provider}`);
        window.open(response.data.url, "_self");
        console.log(response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const signinCallback = async (provider: string) => {
    try {
        console.log("Signin In With Callback");
        const response = await apiService.get("/api/auth/${provider}");
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const logout = async () => {
    try {
        console.log("Logging Out");
        const response = await apiService.get("/auth/logout");
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getUser = async () => {
    try {
        console.log("Getting User");
        const response = await apiService.get("/api/auth/user");
        console.log("1")
        console.log(response.data);
        console.log("2")
        return response.data;
    } catch (error) {
        throw error;
    }
};
