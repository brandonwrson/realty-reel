import React from "react";
import { StyleSheet, View, Text } from "react-native";
import Button from "../input/buttons/Button";
import VideoUpload from "../videoUpload/VideoUpload";

interface TakeVideoProps {
    projectId: string;
    onNextPress: () => void;
}

const TakeVideo = ({ projectId, onNextPress }: TakeVideoProps) => {
    return (
        <View style={styles.container}>
            <Text style={styles.subheader}>Let’s film your property!</Text>
            <View>
                <View style={styles.buttonContainer}>
                    <Button
                        enabled
                        label="Take A Video"
                        size="small"
                        onPress={onNextPress}
                    ></Button>

                    <VideoUpload 
                        projectId={projectId}
                        onNextPress={onNextPress}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    subheader: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 20,
    },
    container: {
        justifyContent: "space-between",
        flexGrow: 1,
    },
    buttonContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginBottom: 10,
        marginHorizontal: 10,
    },
});

export default TakeVideo;
