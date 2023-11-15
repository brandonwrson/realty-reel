import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Chip as PaperChip } from "react-native-paper";

interface ChipProps {
    label: string;
    selected: boolean;
    title?: string;
    required?: boolean;
    unit?: string;
    money?: boolean;
    error?: any;
    onPress: () => void;
}

const Chip: React.FC<ChipProps> = ({ label, selected, onPress }) => {
    return (
        <View style={styles.container}>
            <PaperChip
                mode={"outlined"}
                onPress={onPress}
                selected={selected}
                showSelectedCheck={false}
                style={selected ? styles.selectedChip : styles.unselectedChip}
            >
                <Text
                    style={
                        selected ? styles.selectedChip : styles.unselectedChip
                    }
                >
                    {label}
                </Text>
            </PaperChip>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 0,
    },
    selectedChip: {
        color: "#1E2430",
        borderRadius: 50,
        fontFamily: "Inter",
        fontSize: 12,
        fontStyle: "normal",
        fontWeight: "600",
        backgroundColor: "white !important",
        borderColor: "white",
    },
    unselectedChip: {
        backgroundColor: "transparent",
        color: "#FFF",
        borderRadius: 50,
        fontFamily: "Inter",
        fontSize: 12,
        fontStyle: "normal",
        fontWeight: "600",
        borderColor: "#FFF",
    },
    input: {
        flex: 1,
        fontSize: 15,
        padding: 10,
        backgroundColor: "rgba(0, 0, 0, 0)",
        border: "none",
    },
});

export default Chip;
