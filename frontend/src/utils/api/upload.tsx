import { API_BASE_URL } from "./api";
import axios from "axios";
import { Platform } from "react-native";
import * as FileSystem from "expo-file-system";

const apiService = axios.create({
    baseURL: API_BASE_URL + "/api/raw",
});

const fetchVideoFromUri = async (uri: string) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    return blob;
};

export const uploadVideo = async (projectId: string, uri: string) => {
    try {
        if (Platform.OS === "web") {
            console.log("Uploading Video");
            const fileData = await fetchVideoFromUri(uri);
            const file = new File([fileData], "video.mp4", {
                type: "video/mp4",
            });
            const formData = new FormData();
            formData.append("file", file);

            const response = await apiService.put(
                `/upload/${projectId}`,
                formData
            );
            return response.data;
        } else if (Platform.OS === "ios" || Platform.OS === "android") {
            const response = await FileSystem.uploadAsync(
                API_BASE_URL + `/api/raw/upload/${projectId}`,
                uri,
                {
                    fieldName: "file",
                    httpMethod: "PUT",
                    uploadType: FileSystem.FileSystemUploadType.MULTIPART,
                }
            );
        }
    } catch (error) {
        console.error("Error uploading video:", error);
        throw error;
    }
};

export const downloadEditedVideo = async (project_id: string) => 
{
    try {
        const response = await apiService.get(`/downloadEdited/${project_id}`, {
            responseType: 'arraybuffer',
        });
        const base64 = btoa(
            new Uint8Array(response.data).reduce((data, byte) => data + String.fromCharCode(byte), '')
        );
        const videoUri = `data:video/mp4;base64,${base64}`;
        return videoUri;
    } catch (error) {
        console.error("Error editing video:", error);
        throw error;
    }
};
