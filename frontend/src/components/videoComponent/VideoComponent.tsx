import React, { useRef, useState } from 'react';
import { StyleSheet, View, Text, Platform } from 'react-native';
import { Video, ResizeMode } from 'expo-av';

interface VideoComponentProps {
  uri: string;
  title?: string;
}

const VideoComponent: React.FC<VideoComponentProps> = ({
    uri,
    title
}) => {
    const video = React.useRef(null);
    const [status, setStatus] = React.useState({});

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {title}
            </Text>
            <Video
                ref={video}
                style={styles.video}
                source={{ uri }}
                useNativeControls
                resizeMode={ResizeMode.COVER}
                videoStyle={styles.internalVideo}
                isLooping
                onPlaybackStatusUpdate={status => setStatus(() => status)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    internalVideo: {
        width: "100%",
        height: "100%",
    },
    video: {
        alignSelf: "center",
        width: "25%",
        height: "75%",
        maxHeight: 600,
        ...(Platform.OS === 'web' && { minWidth: 300 }), // Apply minHeight only on the web
        aspectRatio: 9 / 16,
    },
    title: {
        margin: 20,
        fontSize: 30,
        fontFamily: "Inter_700Bold",
        color: "white",
    },
});

export default VideoComponent;