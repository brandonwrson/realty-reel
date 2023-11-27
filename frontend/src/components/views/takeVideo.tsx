import React from "react";
import { StyleSheet, View, Text } from "react-native";
import Button from "../input/buttons/Button";

interface TagSelectionProps {
    onNextPress: () => void;
}

const TakeVideo = ({ onNextPress }: TagSelectionProps) => {
    return (
        <>
            <Text style={styles.subheader}>Let’s film your property!</Text>
            <View>
                <Button
                    enabled
                    label="Take A Video"
                    size="small"
                    onPress={() => {
                        onNextPress;
                    }}
                ></Button>
            </View>
            <View style={styles.button}>
                <Button
                    enabled
                    label="Upload A video"
                    size="small"
                    onPress={() => {}}
                ></Button>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    subheader: {
        color: "#FFF",
        fontFamily: "Inter",
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 70,
    },
    button: {
        marginTop: 20,
    },
});

export default TakeVideo;
