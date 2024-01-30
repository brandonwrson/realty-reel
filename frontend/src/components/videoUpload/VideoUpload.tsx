import React, { useState } from "react";
import { View, StyleSheet, ActivityIndicator, Alert, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import Button from "../input/buttons/Button";
import Icon from "react-native-vector-icons/FontAwesome";
import * as FileSystem from 'expo-file-system';

const VideoUpload: React.FC = () => {
    const [uploading, setUploading] = useState(false);
    const [downloadUrl, setDownloadUrl] = useState("");
    const [uploadError, setUploadError] = useState(false);

    const pickVideo = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Videos,
                allowsEditing: true,
                aspect: [16, 9],
                quality: 1,
                base64: true,
            });

            console.log(result);

            if (!result.canceled) {
                await uploadVideo(result.assets[0].uri);
            }
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "An error occurred while picking the video.");
        }
    };

    const fetchVideoFromUri = async (uri: string) => {
        const response = await fetch(uri);
        const blob = await response.blob();
        return blob;
    };

    const uploadVideo = async (uri: string) => {
        // Use this if running on same machine
        const apiUrl = "http://127.0.0.1:5000/api/execute/"; //CHANGE THIS IF YOU EXPERIENCE A CORS ERROR

        // Use ngrok to expose the localhost server if running on different machine
        //const apiUrl = "https://d1f6-169-231-210-125.ngrok-free.app/api/execute/";
        
        setUploading(true);
        setUploadError(false);

        try {
            if (Platform.OS === 'web') {
                const fileData = await fetchVideoFromUri(uri);
                const file = new File([fileData], "video.mp4", {
                    type: "video/mp4",
                });
                const formData = new FormData();
                formData.append("file", file);

                const options = {
                    method: "PUT",
                    body: formData,
                };

                const response = await fetch(apiUrl, options);

                if (response.ok) {
                    const blob = await response.blob();
                    const url = URL.createObjectURL(blob);
                    setDownloadUrl(url);
                } else {
                    setUploadError(true);
                    Alert.alert("Error", `HTTP-Error: ${response.status}`);
                }
            }
            else if (Platform.OS === 'ios' || Platform.OS === 'android') {
                const response = await FileSystem.uploadAsync(
                    apiUrl,
                    uri, {
                        fieldName: "file",
                        httpMethod: "PUT",
                        uploadType: FileSystem.FileSystemUploadType.MULTIPART
                    }
                );
            }
            
        } catch (error) {
            console.error(error);
            setUploadError(true);
            Alert.alert(
                "Error",
                "An error occurred while uploading the video."
            );
        } finally {
            setUploading(false);
        }
    };

    const handleDownloadPress = () => {
        const a = document.createElement("a");
        a.href = downloadUrl;
        a.download = "downloaded_video.mp4";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(downloadUrl);
    };

    return (
        <View style={styles.container}>
            {uploading && <ActivityIndicator size="large" />}
            {uploadError && (
                <Icon name="exclamation-triangle" size={30} color="red" />
            )}
            {!uploading && !downloadUrl && (
                <Button
                    label="Upload a Video"
                    iconName="video-camera"
                    onPress={pickVideo}
                    enabled={!uploading}
                />
            )}
            {downloadUrl && (
                <Button
                    label="Download Video"
                    iconName="download"
                    onPress={handleDownloadPress}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});

export default VideoUpload;