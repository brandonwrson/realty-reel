import React from "react";
import { StyleSheet, View, Text } from "react-native";
import Button from "../input/buttons/Button";
import VideoUpload from "../videoUpload/VideoUpload";

interface TagSelectionProps {
    onNextPress: () => void;
}

const TakeVideo = ({ onNextPress }: TagSelectionProps) => {
    return (
        <>
            <Text style={styles.subheader}>Let’s film your property!</Text>
            {/* <View>
                <Button
                    enabled
                    label="Take A Video"
                    size="small"
                    onPress={() => {
                        onNextPress;
                    }}
                ></Button>
            </View> */}
            <View style={styles.container}>
                <VideoUpload></VideoUpload>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    subheader: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 20,
    },
    container: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginBottom: 10,
        marginHorizontal: 10,
    }
});

export default TakeVideo;
