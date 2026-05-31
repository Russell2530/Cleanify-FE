import { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity,
    StyleSheet, ActivityIndicator, KeyboardAvoidingView,
    Platform, Alert, ScrollView
} from 'react-native';
import { router } from 'expo-router';
import { Eye, EyeOff, Shirt, LogIn } from 'lucide-react-native';
import api, { saveToken } from '../utils/api';
import { showError, showSuccess } from '../utils/toast';

export default function LoginScreen() {
    const [email, setEmail]       = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading]   = useState(false);
    const [error, setError]       = useState('');

   const handleLogin = async () => {
    if (!email || !password) {
        showError('Email dan password wajib diisi.');
        return;
    }

    setLoading(true);
    setError('');

    try {
        const res = await api.post('/login', { email, password });
        const { token, user } = res.data;

        if (user.role !== 'customer') {
            showError('Akun ini bukan akun pelanggan.');
            setLoading(false);
            return;
        }

        await saveToken(token);
        showSuccess('Selamat datang, ' + user.name + '!');
        router.replace('/(tabs)');
    } catch (err: any) {
        showError(err.response?.data?.message || 'Login gagal. Coba lagi.');
    } finally {
        setLoading(false);
    }
};

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.iconWrap}>
                        <Shirt size={32} color="#fff" />
                    </View>
                    <Text style={styles.appName}>Cleanify</Text>
                    <Text style={styles.appSub}>Lacak status laundry kamu</Text>
                </View>

                {/* Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Masuk ke Akun</Text>
                    <Text style={styles.cardSub}>Gunakan akun pelanggan kamu</Text>

                    {/* Email */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="email@kamu.com"
                            placeholderTextColor="#94a3b8"
                            value={email}
                            onChangeText={(text) => setEmail(text.trimStart())}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* Password */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Password</Text>
                        <View style={styles.passwordWrap}>
                            <TextInput
                                style={styles.passwordInput}
                                placeholder="Masukkan password"
                                placeholderTextColor="#94a3b8"
                                value={password}
                                onChangeText={(text) => setPassword(text.trimStart())}
                                secureTextEntry={!showPass}
                            />
                            <TouchableOpacity
                                onPress={() => setShowPass(!showPass)}
                                style={styles.eyeBtn}
                            >
                                {showPass
                                    ? <EyeOff size={18} color="#94a3b8" />
                                    : <Eye size={18} color="#94a3b8" />
                                }
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Button */}
                    <TouchableOpacity
                        style={[styles.btn, loading && styles.btnDisabled]}
                        onPress={handleLogin}
                        disabled={loading}
                        activeOpacity={0.8}
                    >
                        {loading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <View style={styles.btnInner}>
                                <LogIn size={18} color="#fff" />
                                <Text style={styles.btnText}>Masuk</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>

                <Text style={styles.footer}>© 2026 Cleanify. All rights reserved.</Text>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1e40af',
    },
    scroll: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    iconWrap: {
        width: 64,
        height: 64,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    appName: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
        letterSpacing: -0.5,
    },
    appSub: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        marginTop: 4,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 28,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 24,
        elevation: 8,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 4,
    },
    cardSub: {
        fontSize: 13,
        color: '#94a3b8',
        marginBottom: 24,
    },
    errorBox: {
        backgroundColor: '#fee2e2',
        borderRadius: 10,
        padding: 12,
        marginBottom: 16,
    },
    errorText: {
        color: '#dc2626',
        fontSize: 13,
        fontWeight: '500',
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#475569',
        marginBottom: 6,
    },
    input: {
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        borderRadius: 12,
        padding: 12,
        fontSize: 14,
        color: '#0f172a',
        backgroundColor: '#f8fafc',
    },
    passwordWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        borderRadius: 12,
        backgroundColor: '#f8fafc',
    },
    passwordInput: {
        flex: 1,
        padding: 12,
        fontSize: 14,
        color: '#0f172a',
    },
    eyeBtn: {
        padding: 12,
    },
    btn: {
        backgroundColor: '#1d4ed8',
        borderRadius: 12,
        padding: 14,
        alignItems: 'center',
        marginTop: 8,
        shadowColor: '#1d4ed8',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    btnDisabled: {
        opacity: 0.7,
    },
    btnInner: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    btnText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
    },
    footer: {
        textAlign: 'center',
        color: 'rgba(255,255,255,0.4)',
        fontSize: 12,
        marginTop: 24,
    },
});