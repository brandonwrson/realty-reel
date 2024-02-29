import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    TouchableOpacity,
} from "react-native";
import { Bar as ProgressBar } from "react-native-progress";

interface ProjectThumbnailProps {
    image: string;
    title?: string;
    progress?: number; // Between 0 and 1
    status?: string;
    onPress?: () => void;
    errors?: any;
}

const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({
    image,
    title,
    progress,
    status,
    onPress,
}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
                <ImageBackground source={{ uri: image }} style={styles.image}>
                    {status === "Processing" && (
                        <View style={styles.overlay}>
                            <ProgressBar
                                progress={progress}
                                style={styles.progressBar}
                                width={null}
                                height={3}
                                unfilledColor="#D9D9D9"
                            />
                        </View>
                    )}
                </ImageBackground>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.status}>
                    {status === "Processing" ? "Processing..." : status}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        padding: 10,
        flex: 1,
        flexWrap: "wrap",
    },
    image: {
        borderRadius: 10,
        resizeMode: "cover",
        overflow: "hidden",
        aspectRatio: 1,
    },
    title: {
        color: "white",
        fontWeight: "600",
    },
    status: {
        color: "white",
    },
    progressBar: {
        width: "90%",
    },
    overlay: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#2C3443",
        opacity: 0.75,
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "8%",
    },
});

export default ProjectThumbnail;
