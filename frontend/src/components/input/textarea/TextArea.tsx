import { FormikErrors } from "formik";
import React from "react";
import { View, Text, TextInput as RNTextInput, StyleSheet } from "react-native";

interface TextAreaProps {
    title: string;
    required?: boolean;
    hint?: string;
    default?: string;
    error?: any;
    touched?: any;
    onChangeText: (text: string) => void;
}

const TextArea: React.FC<TextAreaProps> = ({
    title,
    required = false,
    hint,
    default: defaultValue,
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
                <RNTextInput
                    multiline={true}
                    numberOfLines={4}
                    style={[
                        styles.input,
                        error && touched ? styles.inputError : null,
                    ]}
                    placeholder={hint}
                    placeholderTextColor="white"
                    defaultValue={defaultValue}
                    onChangeText={onChangeText}
                />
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
        height: 100,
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

export default TextArea;
