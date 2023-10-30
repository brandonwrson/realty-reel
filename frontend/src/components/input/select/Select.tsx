import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

interface SelectProps {
    title: string;
    required?: boolean;
    hint?: string;
    default?: string;
    unit?: string;
    money?: boolean;
    error?: any;
    touched?: any;
    items: { label: string; value: string }[];
    onValueChange: (text: string) => void;
}

const Select: React.FC<SelectProps> = ({
    title,
    required = false,
    hint,
    default: defaultValue,
    unit,
    money,
    error,
    touched,
    items,
    onValueChange,
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {title} {required && <Text style={styles.required}>*</Text>}
            </Text>
            <View style={styles.inputContainer}>
                {money && <Text>$</Text>}
                <Picker
                    style={[
                        styles.input,
                        error && touched ? styles.inputError : null,
                    ]}
                    selectedValue={defaultValue}
                    onValueChange={(value) => onValueChange(value)}
                >
                    {items.map((item) => (
                        <Picker.Item
                            key={item.value}
                            label={item.label}
                            value={item.value}
                        />
                    ))}
                </Picker>
                {unit && <Text style={styles.unit}>{unit}</Text>}
            </View>
            {error && touched && <Text style={styles.errorText}>{error}</Text>}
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

export default Select;
