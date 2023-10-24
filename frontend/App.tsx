import React from "react";
import { StyleSheet, Text, View } from "react-native";
import TempForm from "./src/components/tempForm/TempForm";

export default function App() {
    return (
        <View style={styles.container}>
            <TempForm></TempForm>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
});
