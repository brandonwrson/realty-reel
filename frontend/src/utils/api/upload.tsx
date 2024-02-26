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

export const downloadVideo = async (baseFilePath: string) => {
    try {
        const filePath = "./" + baseFilePath;
        // Determine the platform
        if (Platform.OS === "web") {
            console.log("Downloading Video");
            // Make a GET request to the new API endpoint

            const response = await apiService.get(
                `/downloadEdited`, // Adjusted endpoint
                {
                    params: { filePath }, // Include filePath as a query parameter
                    responseType: "blob", // Important for handling the binary data
                }
            );

            // Create a URL for the blob
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "video.mp4"); // Set the file name for the download
            document.body.appendChild(link);
            link.click();

            // Clean up and remove the link
            link.parentNode?.removeChild(link);
            window.URL.revokeObjectURL(url);
        } else if (Platform.OS === "ios" || Platform.OS === "android") {
            // You would use FileSystem.downloadAsync to handle the download
            const fileUri = FileSystem.documentDirectory + "video.mp4";
            // Construct the full API URL with the query parameter for filePath
            const apiURL =
                API_BASE_URL +
                `/downloadEdited?filePath=${encodeURIComponent(filePath)}`;
            const response = await FileSystem.downloadAsync(apiURL, fileUri);

            if (response.status !== 200) {
                throw new Error("Failed to download video");
            }

            return fileUri;
        }
    } catch (error) {
        console.error("Error downloading video:", error);
        throw error;
    }
};
