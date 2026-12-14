import { useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";

import StepsDemo from "./examples/StepsDemo";
import PasswordDemo from "./examples/PasswordDemo";

export default function App() {

    const [screen, setScreen] = useState("home");

    return (
        <ScrollView contentContainerStyle={styles.container}>

            {screen === "home" ? (
                <View>
                    <Text style={styles.title}>
                        Interaction Patterns
                    </Text>

                    <Text style={styles.subtitle}>
                        TDDC73 - SDK Demo
                    </Text>

                    <Pressable
                        style={styles.button}
                        onPress={() => setScreen("steps")}
                    >
                        <Text style={styles.buttonText}>
                            Steps Left
                        </Text>
                    </Pressable>

                    <Pressable
                        style={styles.button}
                        onPress={() => setScreen("password")}
                    >
                        <Text style={styles.buttonText}>
                            Password Strength Meter
                        </Text>
                    </Pressable>
                </View>
            ) : (
                <View>
                    <Pressable
                        style={styles.backButton}
                        onPress={() => setScreen("home")}
                    >
                        <Text style={styles.backText}>
                            ← Back to home
                        </Text>
                    </Pressable>

                    {screen === "steps" && <StepsDemo />}

                    {screen === "password" && <PasswordDemo />}
                </View>
            )}

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 25,
        backgroundColor: "#FFFFFF",
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
    },

    subtitle: {
        fontSize: 16,
        color: "#6B7280",
        textAlign: "center",
        marginBottom: 30,
    },

    button: {
        backgroundColor: "#2563EB",
        padding: 18,
        borderRadius: 10,
        marginBottom: 15,
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "bold",
        textAlign: "center",
    },

    backButton: {
        marginBottom: 30,
    },

    backText: {
        color: "#2563EB",
        fontSize: 16,
    },
});