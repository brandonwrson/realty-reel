import React from "react";
import { StyleSheet, Text, View } from "react-native";
import TempForm from "./src/components/tempForm/TempForm";
import TagSelection from "./src/components/tagSelection/TagSelection";

export default function App() {
    return (
        <View style={styles.container}>
            <TagSelection></TagSelection>
            {/* <TempForm></TempForm> */}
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
