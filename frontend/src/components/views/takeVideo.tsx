import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { useFormik } from "formik";
import * as Yup from "yup";
import Chip from "../input/chip/Chip";
import Button from "../input/buttons/Button";

const TakeVideo = () => {
    return (
        <>
            <Text style={styles.subheader}>Let’s film your property!</Text>
            <View>
                <Button
                    enabled
                    label="Take A Video"
                    size="small"
                    onPress={() => {}}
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
