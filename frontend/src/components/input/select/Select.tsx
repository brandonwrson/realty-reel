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
            <View>
                {money && <Text style={styles.dollarSign}>$</Text>}
                <Picker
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
        marginBottom: 16,
    },
    title: {
        fontSize: 16,
        marginBottom: 8,
    },
    required: {
        color: "red",
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 4,
        borderColor: "#ccc",
        paddingLeft: 8,
    },
    dollarSign: {
        fontSize: 16,
    },
    input: {
        flex: 1,
        fontSize: 16,
        padding: 8,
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
