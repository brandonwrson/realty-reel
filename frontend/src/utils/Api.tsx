// apiService.js
import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:5000"; // Replace with your API base URL

const apiService = axios.create({
    baseURL: API_BASE_URL,
});

export const registerGame = async (provider: string) => {
    try {
        console.log("Sending request");
        const response = await apiService.put("/auth/${provider}");
        return response.data;
    } catch (error) {
        throw error;
    }
};
