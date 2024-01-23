import { API_BASE_URL } from "./api";
import axios from "axios";

const apiService = axios.create({
    baseURL: API_BASE_URL + "/projects",
});

type ProjectData = {
    address1: string;
    address2: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    housetype: string;
    numbeds: string;
    numbath: string;
    sqfoot: string;
    rent: string;
    desc: string;
};

export const createProject = async (projectData: ProjectData) => {
    try {
        console.log("Creating Project");
        const response = await apiService.post("/create", projectData);
        return response.data;
    } catch (error) {
        console.error("Error creating project:", error);
        throw error;
    }
};

export const deleteProject = async (id: string) => {
    try {
        console.log("Deleting Project");
        const response = await apiService.delete(`/delete/${id}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getProject = async (id: string) => {
    try {
        console.log("Getting Project");
        const response = await apiService.get(`/get/${id}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const updateProject = async (projectData: ProjectData) => {
    try {
        console.log("Updating Project");
        const response = await apiService.put("/update", projectData);
        return response.data;
    } catch (error) {
        throw error;
    }
};
