import React, { useState } from "react";
import { View, StyleSheet, ActivityIndicator, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import Button from "../input/buttons/Button";
import Icon from "react-native-vector-icons/FontAwesome";
import { uploadVideo } from "../../utils/api/upload";
import { useUploadContext } from "../../contexts/UploadContext";

interface VideoUploadProps {
    projectId: string;
    onNextPress: () => void;
}

const VideoUpload: React.FC<VideoUploadProps> = ({ projectId, onNextPress }) => {
    const { uploading, setUploading } = useUploadContext();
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

            setUploading(true); 
            setUploadError(false);

            if (!result.canceled) {
                onNextPress();
                await uploadVideo(projectId, result.assets[0].uri);
            }
        } catch (error) {
            setUploadError(true);
            console.error(error);
            Alert.alert("Error", "An error occurred while picking the video.");
            setUploading(false); 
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