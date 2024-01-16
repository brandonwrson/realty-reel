import React from "react";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";

const loginPage: React.FC = () => {
    return (
        <>
            <View style={styles.image}></View>
            <View style={styles.loginSection}>
                <Text>RealtyReel</Text>
                <Text>
                    Take professional quality videos of your property in
                    minutes.
                </Text>
                <TouchableOpacity>
                    <Text>Login</Text>
                    <Text>Sign Up</Text>
                </TouchableOpacity>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    image: {},
    loginSection: {},
});

export default loginPage;
