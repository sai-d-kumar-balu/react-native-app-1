import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [error, setError] = useState("");

    const onLogin = () => {
        // simple validation only (no API)
        if (!email.includes("@") || password.length < 4) {
            setError("Enter a valid email and password (min 4 chars)");
            return;
        }
        setError("");
        // replace with your main app route (tabs group)
        router.replace("/dashboard");
    };

    return (
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <View style={styles.container}>
                {/* crazy colorful back shapes */}
                <View style={[styles.shape, styles.shape1]} />
                <View style={[styles.shape, styles.shape2]} />
                <View style={[styles.shape, styles.shape3]} />

                <View style={styles.card}>
                    <Text style={styles.title}>Welcome ✨</Text>

                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                        placeholder="you@wildmail.com"
                        placeholderTextColor="#fffb"
                        style={styles.input}
                    />

                    <Text style={[styles.label, { marginTop: 12 }]}>Password</Text>
                    <View style={styles.pwRow}>
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!show}
                            placeholder="Type something secret..."
                            placeholderTextColor="#fffb"
                            style={[styles.input, { flex: 1 }]}
                        />
                        <TouchableOpacity
                            onPress={() => setShow((s) => !s)}
                            style={styles.eyeBtn}
                            accessibilityLabel="Toggle password visibility"
                        >
                            <Text style={styles.eye}>{show ? "🙈" : "👁️"}</Text>
                        </TouchableOpacity>
                    </View>

                    {error ? <Text style={styles.error}>{error}</Text> : null}

                    <Pressable style={styles.loginBtn} onPress={onLogin}>
                        <Text style={styles.loginText}>Blast Off 🚀</Text>
                    </Pressable>

                    <Pressable
                        onPress={() => {
                            setEmail("demo@demo.com");
                            setPassword("demo1234");
                            setError("");
                        }}
                        style={styles.smallBtn}
                    >
                        <Text style={styles.smallText}>Quick fill (demo)</Text>
                    </Pressable>
                </View>

                <Text style={styles.footer}>No network, no problem — local only.</Text>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    flex: { flex: 1 },
    container: {
        flex: 1,
        backgroundColor: "#0f0c29",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
    },
    shape: {
        position: "absolute",
        borderRadius: 200,
        opacity: 0.22,
        transform: [{ rotate: "25deg" }],
    },
    shape1: { width: 420, height: 420, backgroundColor: "#ff5f6d", top: -120, left: -120 },
    shape2: { width: 360, height: 360, backgroundColor: "#ffc371", top: -40, right: -100, transform: [{ rotate: "-12deg" }] },
    shape3: { width: 540, height: 540, backgroundColor: "#24c6dc", bottom: -220, left: -160, opacity: 0.12 },

    card: {
        width: "100%",
        maxWidth: 520,
        padding: 22,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.04)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
        shadowColor: "#000",
        shadowOpacity: 0.6,
        shadowRadius: 20,
        elevation: 8,
        backdropFilter: "blur(6px)",
    },
    title: {
        color: "#fff",
        fontSize: 34,
        fontWeight: "700",
        marginBottom: 18,
        textShadowColor: "#ff5f6d55",
        textShadowOffset: { width: 0, height: 6 },
        textShadowRadius: 14,
    },
    label: { color: "#e6e6e6", marginBottom: 6, fontWeight: "600" },
    input: {
        color: "#fff",
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 12,
        backgroundColor: "rgba(255,255,255,0.03)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.04)",
        marginBottom: 6,
    },
    pwRow: { flexDirection: "row", alignItems: "center" },
    eyeBtn: {
        marginLeft: 8,
        padding: 8,
    },
    eye: { fontSize: 20 },
    loginBtn: {
        marginTop: 18,
        backgroundColor: "#7b2ff7",
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: "center",
        shadowColor: "#7b2ff7",
        shadowOpacity: 0.6,
        shadowRadius: 18,
    },
    loginText: { color: "#fff", fontWeight: "800", fontSize: 16 },
    smallBtn: { marginTop: 10, alignItems: "center" },
    smallText: { color: "#ddd", textDecorationLine: "underline" },
    footer: { color: "#bbb", marginTop: 16, fontSize: 12 },
    error: { color: "#ff6b6b", marginTop: 6, fontWeight: "700" },
});