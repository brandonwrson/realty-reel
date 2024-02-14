import { API_BASE_URL } from "./api";
import axios from "axios";

const apiService = axios.create({
    baseURL: API_BASE_URL + "/api/execute",
});

export const editVideo = async (project_id: string, tags: string) => {
    try {
        console.log("Editing video");

        const params = new URLSearchParams();
        params.append("project_id", project_id);
        params.append("tags", tags);

        const queryString = params.toString();
        const response = await apiService.get(`/edit/?${queryString}`);
        return response.data;
    } catch (error) {
        console.error("Error editing video:", error);
        throw error;
    }
};

