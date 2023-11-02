import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Chip as PaperChip } from 'react-native-paper';

interface ChipProps {
    label: string;
    selected: boolean;
    onPress: () => void;
}

const Chip: React.FC<ChipProps> = ({
    label,
    selected,
    onPress
}) => {


    return (
        <View style={styles.container}>
                <PaperChip 
                    mode={'outlined'}
                    onPress={onPress}
                    selected={selected}
                    style={ selected ? styles.selectedChip : styles.unselectedChip}
                >
                    <Text style={ selected ? styles.selectedChip : styles.unselectedChip}>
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
        backgroundColor: "white",
    },
    unselectedChip: {
        color: "white",
        backgroundColor: "transparent",
    },
    title: {
        fontSize: 15,
        marginBottom: 5,
        fontWeight: "600",
        paddingLeft: 10,
        paddingRight: 10,
    },
    required: {
        color: "#006EB8",
        fontWeight: "600",
        fontSize: 20,
        height: 18,
    },
    inputContainer: {
        flexDirection: "row",
        borderRadius: 10,
        backgroundColor: "rgba(0, 0, 0, 0.40)",
        boxShadow: "0px 0px 20px 0px rgba(0, 0, 0, 0.07) inset",
    },
    input: {
        flex: 1,
        fontSize: 15,
        padding: 10,
        backgroundColor: "rgba(0, 0, 0, 0)",
        border: "none",
    },
    inputError: {
        borderColor: "red",
    },
    unit: {
        fontSize: 16,
        paddingRight: 8,
    },
    errorText: {
        color: "red",
        marginTop: 4,
        fontSize: 12,
    },
});

export default Chip;