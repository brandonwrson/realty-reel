import React from "react";
import { View, TouchableOpacity, Text, StyleSheet, Dimensions} from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome'; 

const windowWidth = Dimensions.get('window').width;

interface ButtonProps {
    label: string;
    size?: string;
    iconName?: string;
    enabled?: boolean;
    error?: any;
    onPress: () => void;
}

const Button: React.FC<ButtonProps> = ({
    label,
    size,
    iconName,
    enabled,
    error,
    onPress
}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={enabled ? onPress : () => {}} style={[styles.buttonContainer, enabled ? styles.enabledButton : styles.disabledButton,  size === "big" ? styles.bigButton : styles.smallButton]}>
                {iconName && <Icon name={iconName} style={styles.icon}></Icon>}
                <Text style={styles.buttonLabel}>{label}</Text>
            </TouchableOpacity>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
        
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 0,
    },
    errorText: {
        color: "red",
        marginTop: 4,
        fontSize: 12,
    },
    smallButton: {
        width: 150
    },
    bigButton: {
        width: windowWidth * 0.9
    },
    enabledButton: {
        backgroundColor: "#006EB8",
    },
    disabledButton: {
        backgroundColor: "#4D4D4D",
    },
    buttonContainer: {
       padding: 10,
       margin: 10,
       borderRadius: 10,
       alignContent: "center",
       justifyContent: "center",
       flexDirection: "row"
    },
    icon: {
        color: "white",
        alignSelf: "center",
        marginRight: 10,
    },
    buttonLabel: {
        color: "white",
        fontWeight: "700",
        alignSelf: "center",
    }
});

export default Button;