import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import Button from '../input/buttons/Button';

interface VideoUploadProps {
  // Add any props for TempForm here if needed
}

const VideoUpload: React.FC<VideoUploadProps> = () => {

    const pickVideo = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Videos,
                allowsEditing: true,
                aspect: [16, 9],
                quality: 1,
                base64: true,
            });

            console.log(result)

            if (!result.canceled) {
                const video = await fetchVideoFromUri(result.assets[0].uri);
                console.log(video);
                uploadVideo(video);
            }
        } catch (error) {
            console.log(error);
        }
    };

    //  Retrieve video file's blob data from URI
    const fetchVideoFromUri = async (uri: string) => {
        const response = await fetch(uri);
        const blob = await response.blob();
        return blob;
    };

    const uploadVideo = async (fileData: Blob) => {
        const apiUrl = 'http://localhost:5000/api/raw/upload';

        try {
            // Create a FormData object with video file attached
            const fileType = fileData.type.split('/')[1]; 
            const file = new File([fileData], `video.${fileType}`, { type: `video/${fileType}` });
            const formData = new FormData();
            formData.append('file', file);

            console.log(file)

            const options = {
                method: 'PUT',
                body: formData,
            };
            
            const response = await fetch(apiUrl, options);
            const responseData = await response.json();
            console.log('Response:', responseData);
        } catch (error) {
            console.error('Error uploading video:', error);
        }
    };

  return (
    <View style={styles.container}>
        <Button label="Upload a Video" iconName={"video-camera"} onPress={pickVideo} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default VideoUpload;