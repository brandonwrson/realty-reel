import React from "react";
import { View, Text, TextInput as RNTextInput, StyleSheet } from "react-native";

interface TextInputProps {
    title: string;
    required?: boolean;
    hint?: string;
    default?: string;
    unit?: string;
    money?: boolean;
    error?: any;
    touched?: any;
    onChangeText: (text: string) => void;
}

const TextInput: React.FC<TextInputProps> = ({
    title,
    required = false,
    hint,
    default: defaultValue,
    unit = "",
    money = false,
    error,
    touched,
    onChangeText,
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {title} {required && <Text style={styles.required}>*</Text>}
            </Text>
            <View style={styles.inputContainer}>
                {money && <Text>$</Text>}
                <RNTextInput
                    style={[
                        styles.input,
                        error && touched ? styles.inputError : null,
                    ]}
                    placeholder={hint}
                    placeholderTextColor="#696969"
                    defaultValue={defaultValue}
                    onChangeText={onChangeText}
                />
                {unit && <Text style={styles.unit}>{unit}</Text>}
            </View>
            <View>
                {error &&
                    touched &&
                    (Array.isArray(error) ? (
                        <ul>
                            {error.map((item, index) => (
                                <li key={index}>{item.toString()}</li>
                            ))}
                        </ul>
                    ) : (
                        <Text style={styles.errorText}>{error.toString()}</Text>
                    ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 0,
    },
    title: {
        color: "#FFF",
        fontFamily: "Inter",
        fontSize: 15,
        fontStyle: "normal",
        fontWeight: "600",
    },
    required: {
        color: "#006EB8",
        fontWeight: "600",
        fontSize: 20,
        position: "relative",
        top: 5,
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
        color: "#FFF",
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

export default TextInput;
