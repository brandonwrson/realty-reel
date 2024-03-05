import { API_BASE_URL } from "./api";
import axios from "axios";

const apiService = axios.create({
    baseURL: API_BASE_URL + "/api/projects",
});

export type ProjectData = {
    address1: string;
    address2: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    housetype: string;
    numbeds: string;
    numbath: string;
    sqrfoot: string;
    rent: string;
    desc: string;
};

export const createProject = async (proj_name: string) => {
    try {
        console.log("Creating Project");
        const queryParams = new URLSearchParams({
            proj_name: proj_name,
        });

        const response = await apiService.post(`/create?${queryParams}`);
        return response.data;
    } catch (error) {
        console.error("Error creating project:", error);
        throw error;
    }
};

export const deleteProject = async (id: string) => {
    try {
        console.log("Deleting Project:", id);
        const response = await apiService.delete(`/delete?proj_id=${id}`);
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

export const updateProject = async (
    projectId: string,
    projectData: ProjectData
) => {
    try {
        console.log("Updating Project");
        const queryParams = new URLSearchParams({
            proj_id: projectId,
            address1: projectData.address1,
            address2: projectData.address2,
            city: projectData.city,
            state: projectData.state,
            zip: projectData.zip,
            country: projectData.country,
            housetype: projectData.housetype,
            numbeds: projectData.numbeds,
            numbath: projectData.numbath,
            sqrfoot: projectData.sqrfoot,
            rent: projectData.rent,
            desc: projectData.desc,
        });

        const response = await apiService.put(`/update?${queryParams}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getProjectsByUserId = async (userId: string) => {
    try {
        console.log("Getting Projects for User");
        const response = await apiService.get(`/getProjectsByUserId/${userId}`);
        return response.data;
    } catch (error) {
        console.error("Error getting projects for user:", error);
        throw error;
    }
};

export const getAllProjects = async () => {
    try {
        console.log("Getting All Projects");
        const response = await apiService.get("/getAll");
        // Check if response.data.projects is a string and parse it
        if (typeof response.data.projects === "string") {
            // Parse the projects string into a JSON array
            const projectsArray = JSON.parse(response.data.projects);
            return projectsArray; // Now this is a JSON array of projects
        } else {
            // If it's already in the expected format (though based on your description, it seems it won't be)
            return response.data.projects;
        }
    } catch (error) {
        console.error("Error getting all projects:", error);
        throw error;
    }
};
