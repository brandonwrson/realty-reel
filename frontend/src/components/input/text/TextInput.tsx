import { FormikErrors } from "formik";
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
                {money && <Text style={styles.dollarSign}>$</Text>}
                <RNTextInput
                    style={[
                        styles.input,
                        error && touched ? styles.inputError : null,
                    ]}
                    placeholder={hint}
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

export default TextInput;
