import React from "react";
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    TouchableOpacity,
    ActivityIndicator,
} from "react-native";
import { Bar as ProgressBar } from "react-native-progress";
import FontAwesome from "react-native-vector-icons/FontAwesome";

interface ProjectThumbnailProps {
    image: string;
    id: string;
    title?: string;
    progress?: number; // Between 0 and 1
    status?: string;
    onPress?: () => void;
    onDelete?: () => void;
    errors?: any;
}

const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({
    image,
    id,
    title,
    progress,
    status,
    onPress,
    onDelete,
}) => {
    const isProcessing = status !== "Complete";

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
                <ImageBackground
                    source={{ uri: image }}
                    style={[
                        styles.image,
                        isProcessing ? { opacity: 0.5 } : { opacity: 1 },
                    ]}
                    resizeMode="cover"
                >
                    {isProcessing && (
                        <View style={styles.spinnerContainer}>
                            <ActivityIndicator size="large" color="#FFF" />
                        </View>
                    )}
                    <View style={styles.deleteIcon}>
                        <TouchableOpacity onPress={onDelete}>
                            <FontAwesome name="trash" size={30} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                    {status !== "Complete" ? (
                        <View style={styles.overlay}>
                            <ProgressBar
                                progress={
                                    status === "Processing"
                                        ? 0.25
                                        : status === "Generating Subtitles"
                                        ? 0.5
                                        : status === "Editing Video"
                                        ? 0.9
                                        : 0
                                }
                                style={styles.progressBar}
                                width={null}
                                height={3}
                                unfilledColor="#D9D9D9"
                            />
                        </View>
                    ) : (
                        <></>
                    )}
                </ImageBackground>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.status}>{status}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        padding: 10,
        flex: 1,
    },
    image: {
        borderRadius: 10,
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
    spinnerContainer: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
    },
    deleteIcon: {
        position: "absolute",
        top: 10,
        right: 10,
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
