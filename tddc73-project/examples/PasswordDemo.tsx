import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import PasswordStrengthMeter from "../sdk/PasswordStrengthMeter";

export default function PasswordDemo() {

    const [password, setPassword] = useState("");

    return (
        <View>
            <Text style={styles.title}>
                Create a password
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
            />

            <PasswordStrengthMeter password={password} />
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 15,
    },

    input: {
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        marginBottom: 15,
    },
});