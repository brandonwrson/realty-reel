import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Form from "./src/components/views/form";
import TagSelection from "./src/components/views/tagSelection";

export default function App() {
    return (
        <View style={styles.container}>
            <Form></Form>
            <TagSelection></TagSelection>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1E2430",
        alignItems: "center",
        justifyContent: "center",
    },
});
