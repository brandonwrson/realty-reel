import React from "react";
import {
    View,
    Text,
    TextInput as RNTextInput,
    StyleSheet,
    Platform,
} from "react-native";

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
    unit = false,
    money = false,
    error,
    touched,
    onChangeText,
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {title}{" "}
                {required && (
                    <Text
                        style={[
                            styles.required,
                            error && touched ? styles.errorAsterisk : null,
                        ]}
                    >
                        *
                    </Text>
                )}
            </Text>
            <View style={styles.inputContainer}>
                {money && <Text style={styles.money}>$</Text>}
                <RNTextInput
                    style={[
                        styles.input,
                        error && touched ? styles.inputError : null,
                    ]}
                    placeholder={hint}
                    placeholderTextColor="#696969"
                    value={defaultValue}
                    onChangeText={onChangeText}
                />
                {unit && <Text style={styles.unit}>{unit}</Text>}
            </View>
            <View>
                {error &&
                    touched &&
                    (Array.isArray(error) ? (
                        error.map((item, index) => (
                            <View key={index} style={styles.errorItemContainer}>
                                <Text style={styles.errorText}>
                                    • {item.toString()}
                                </Text>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.errorText}>{error.toString()}</Text>
                    ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        width: "100%",
    },
    title: {
        color: "#FFF",
        fontFamily: "Inter_600SemiBold",
        fontSize: 15,
        marginLeft: 10,
        marginBottom: 5,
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
        paddingHorizontal: 10,
        gap: 5,
        backgroundColor: "rgba(0, 0, 0, 0.40)",
        boxShadow: "0px 0px 20px 0px rgba(0, 0, 0, 0.07) inset",
    },
    input: {
        fontSize: 15,
        color: "#FFF",
        paddingVertical: 10,
        flexGrow: 1,
        width: "85%",
        ...Platform.select({
            web: {
                outlineStyle: "none",
            },
        }),
    },
    money: {
        fontSize: 15,
        color: "#FFF",
        alignSelf: "center",
    },
    inputError: {
        borderColor: "red",
    },
    unit: {
        fontSize: 15,
        paddingRight: 5,
        color: "#FFF",
        alignSelf: "center",
    },
    errorText: {
        color: "#F00",
        marginTop: 2,
        fontSize: 12,
        marginHorizontal: 10,
    },
    errorAsterisk: {
        color: "#F00",
    },
    errorItemContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
});

export default TextInput;
