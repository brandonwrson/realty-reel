import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Chip as PaperChip } from 'react-native-paper';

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

const Chip: React.FC<ChipProps> = ({
    label,
    selected,
    title,
    required = false,
    unit,
    money,
    error,
    onPress
}) => {
    return (
        <View style={styles.container}>
            <PaperChip 
                mode={'outlined'}
                onPress={onPress}
                selected={selected}
                showSelectedCheck={false}
                style={[styles.chip, selected ? styles.selectedChip : styles.unselectedChip]}
            >
                <Text style={ selected ? styles.selectedChip : styles.unselectedChip}>
                    {money ? <Text>$</Text> : null} 
                    {label}
                    {unit ? <Text style={styles.unit}>{unit}</Text> : null}
                </Text>
            </PaperChip>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 0,
        marginHorizontal: 2,
    },
    chip: {
        borderRadius: 100,
    },
    selectedChip: {
        color: "#1E2430",
        backgroundColor: "white",
        textShadow: "1px 0px 0px",
        // fontWeight: 'bold',
        // letterSpacing: -0.5,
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