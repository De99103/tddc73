import React from "react";
import { View, Text, StyleSheet } from "react-native";

export interface PasswordStrengthMeterProps {
    password: string;
    algorithm?: (password: string) => number;
    renderStrength?: (score: number) => React.ReactNode;
}

export function defaultAlgorithm(password: string): number {
    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (password.length >= 12) {
        score++;
    }

    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^a-zA-Z0-9\s]/.test(password)) {
        score++;
    }

    return score;
}

export default function PasswordStrengthMeter({
    password,
    algorithm = defaultAlgorithm,
    renderStrength,
}: PasswordStrengthMeterProps) {

    const score = algorithm(password);

    return (
        <View>
            <Text>Password strength: {score}/5</Text>
        </View>
    );
}