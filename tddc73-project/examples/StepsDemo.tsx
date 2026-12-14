import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';

import { StepsLeft, type Step } from "../sdk";

export default function StepsDemo() {
    const [isFinished, setIsFinished] = useState(false);
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [payment, setPayment] = useState('');
    const [email, setEmail] = useState('');


    const testSteps: Step[] = [
        {
            title: "Start",
            content: <Text>Welcome!</Text>
        },
        {
            title: "Details",
            content: <Text>Enter your details.</Text>
        },
        {
            title: "Done",
            content: <Text>Confirm your details.</Text>
        }
    ];
    const steps: Step[] = [
        {
            title: "Information",
            content: (
                <View style={styles.content}>
                    <Text>Full name</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Enter your name"
                        value={name}
                        onChangeText={setName}
                    />

                    <Text>Email</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Enter your email"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>
            )
        },
        {
            title: "Delivery",
            content: (
                <View style={styles.content}>
                    <Text>Address</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Street address"
                        value={address}
                        onChangeText={setAddress}
                    />

                    <Text>City</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Enter your city"
                        value={city}
                        onChangeText={setCity}
                    />
                </View>
            )
        },
        {
            title: "Payment",
            content: (
                <View style={styles.content}>
                    <Text>Choose your payment method</Text>

                    {["Card", "Invoice", "Swish"].map((method) => (
                        <Pressable
                            key={method}
                            onPress={() => setPayment(method)}
                            style={[
                                styles.paymentOption,
                                {
                                    backgroundColor:
                                        payment === method
                                            ? "#DBEAFE"
                                            : "#FFFFFF"
                                }
                            ]}
                        >
                            <Text>
                                {payment === method ? "◉" : "○"} {method}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            )
        },
        {
            title: "Confirmation",
            content: (
                <View style={styles.content}>
                    <Text style={styles.heading}>
                        Review your information
                    </Text>

                    <Text>Name: {name}</Text>
                    <Text>Email: {email}</Text>
                    <Text>Address: {address}</Text>
                    <Text>City: {city}</Text>
                    <Text>Payment: {payment}</Text>
                </View>
            )
        }
    ];
    return (
        <View>
            {/* <StepsLeft
                steps={steps}
                onStepChange={(step) => {
                    console.log("Current step:", step);
                    setIsFinished(false);
                }}
                onComplete={() => {
                    setIsFinished(true);
                    console.log("All steps completed!");
                }}
            /> */}
            <StepsLeft
                steps={testSteps}

                activeColor="#9333EA"
                completedColor="#EC4899"
                inactiveColor="#E5E7EB"

                nextLabel="Continue"
                backLabel="Previous"
                finishLabel="Confirm"

                onStepChange={(step) => {
                    console.log("Current step:", step);
                    setIsFinished(false);
                }}

                onComplete={() => {
                    setIsFinished(true);
                    console.log("All steps completed!");
                }}
            />

            {isFinished && (
                <Text style={{
                    color: "green",
                    fontSize: 15,
                    fontWeight: "bold",
                    textAlign: "center",
                    marginTop: 20
                }}>
                    ✓ All steps completed successfully! hihiiii
                </Text>)}

        </View>
    );
}


const styles = StyleSheet.create({
    contentText: {
        fontSize: 16,
        color: "#c29e33",
        marginTop: 20,
        marginBottom: 20,
        fontWeight: "500",
    },

    content: {
        marginVertical: 20,
        gap: 10,
    },

    input: {
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 8,
        padding: 12,
        fontSize: 15,
    },

    paymentOption: {
        padding: 12,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 8,
    },

    heading: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
    },
});
