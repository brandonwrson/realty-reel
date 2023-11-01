import React, { useState } from "react";
import { View, Text, StyleSheet, GestureResponderEvent } from "react-native";
import { Chip as PaperChip } from 'react-native-paper';

interface ChipProps {
    label: string;
}

const Chip: React.FC<ChipProps> = ({
    label,
}) => {

    const [selected, setSelected] = useState(false);
    
    const onPress = () => {
        setSelected(!selected);
        console.log(`${label} chip pressed`)
    };

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <PaperChip 
                    mode={'outlined'}
                    onPress={onPress}
                    selected={selected}
                    style={{ backgroundColor: selected ? '#6d9ae3' : 'transparent' }}
                >
                    {label}
                </PaperChip>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 0,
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