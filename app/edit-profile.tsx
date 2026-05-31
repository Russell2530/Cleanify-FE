import { useState, useEffect } from 'react';
import {
    View, Text, TextInput, TouchableOpacity,
    StyleSheet, ActivityIndicator, ScrollView,
    KeyboardAvoidingView, Platform
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Save, Eye, EyeOff } from 'lucide-react-native';
import api from '../utils/api';
import { showSuccess, showError } from '../utils/toast';

export default function EditProfileScreen() {
    const [loading, setLoading]           = useState(true);
    const [saving, setSaving]             = useState(false);
    const [name, setName]                 = useState('');
    const [email, setEmail]               = useState('');
    const [phone, setPhone]               = useState('');
    const [address, setAddress]           = useState('');
    const [password, setPassword]         = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [showPass, setShowPass]         = useState(false);
    const [showConfirm, setShowConfirm]   = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/profile');
            const user = res.data.user;
            setName(user.name ?? '');
            setEmail(user.email ?? '');
            setPhone(user.customer?.phone ?? '');
            setAddress(user.customer?.address ?? '');
        } catch (err: any) {
            if (err.response?.status === 401) router.replace('/login');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!name || !phone || !address) {
            showError('Nama, No HP, dan Alamat wajib diisi.');
            return;
        }

        if (password && password !== passwordConfirm) {
            showError('Konfirmasi password tidak cocok.');
            return;
        }

        if (password && password.length < 6) {
            showError('Password minimal 6 karakter.');
            return;
        }

        setSaving(true);
        try {
            const payload: any = { name, email, phone, address };
            if (password) {
                payload.password              = password;
                payload.password_confirmation = passwordConfirm;
            }

            await api.put('/profile', payload);
            showSuccess('Profil berhasil diupdate!');
            router.back();
        } catch (err: any) {
            const msg = err.response?.data?.message
                || Object.values(err.response?.data?.errors ?? {})?.[0]?.[0]
                || 'Gagal update profil.';
            showError(msg);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#1d4ed8" />
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.topbar}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <ArrowLeft size={20} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.topbarTitle}>Edit Profil</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Info Card */}
                <View style={styles.card}>
                    <Text style={styles.sectionLabel}>Informasi Akun</Text>

                    <View style={styles.field}>
                        <Text style={styles.label}>Nama Lengkap</Text>
                        <TextInput
                            style={styles.input}
                            value={name}
                            onChangeText={(text) => setName(text.trimStart())}
                            placeholder="Masukkan nama lengkap"
                            placeholderTextColor="#94a3b8"
                        />
                    </View>

                    <View style={styles.field}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={styles.input}
                            value={email}
                            onChangeText={(text) => setEmail(text.trimStart())}
                            placeholder="Masukkan email"
                            placeholderTextColor="#94a3b8"
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <View style={styles.field}>
                        <Text style={styles.label}>No HP</Text>
                        <TextInput
                            style={styles.input}
                            value={phone}
                            onChangeText={(text) => setPhone(text.trimStart())}
                            placeholder="Masukkan no HP"
                            placeholderTextColor="#94a3b8"
                            keyboardType="phone-pad"
                        />
                    </View>

                    <View style={styles.field}>
                        <Text style={styles.label}>Alamat</Text>
                        <TextInput
                            style={[styles.input, styles.textarea]}
                            value={address}
                            onChangeText={(text) => setAddress(text.trimStart())}
                            placeholder="Masukkan alamat"
                            placeholderTextColor="#94a3b8"
                            multiline
                            numberOfLines={3}
                        />
                    </View>
                </View>

                {/* Password Card */}
                <View style={styles.card}>
                    <Text style={styles.sectionLabel}>Ganti Password (Opsional)</Text>
                    <Text style={styles.hint2}>Kosongkan jika tidak ingin mengubah password</Text>

                    <View style={styles.field}>
                        <Text style={styles.label}>Password Baru</Text>
                        <View style={styles.passwordWrap}>
                            <TextInput
                                style={styles.passwordInput}
                                value={password}
                                onChangeText={(text) => setPassword(text.trimStart())}
                                placeholder="Masukkan password baru"
                                placeholderTextColor="#94a3b8"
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

                    <View style={styles.field}>
                        <Text style={styles.label}>Konfirmasi Password Baru</Text>
                        <View style={styles.passwordWrap}>
                            <TextInput
                                style={styles.passwordInput}
                                value={passwordConfirm}
                                onChangeText={(text) => setPasswordConfirm(text.trimStart())}
                                placeholder="Ulangi password baru"
                                placeholderTextColor="#94a3b8"
                                secureTextEntry={!showConfirm}
                            />
                            <TouchableOpacity
                                onPress={() => setShowConfirm(!showConfirm)}
                                style={styles.eyeBtn}
                            >
                                {showConfirm
                                    ? <EyeOff size={18} color="#94a3b8" />
                                    : <Eye size={18} color="#94a3b8" />
                                }
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <TouchableOpacity
                    style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
                    onPress={handleSave}
                    disabled={saving}
                    activeOpacity={0.8}
                >
                    {saving ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <View style={styles.saveBtnInner}>
                            <Save size={18} color="#fff" />
                            <Text style={styles.saveBtnText}>Simpan Perubahan</Text>
                        </View>
                    )}
                </TouchableOpacity>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container:       { flex: 1, backgroundColor: '#f8fafc' },
    center:          { flex: 1, alignItems: 'center', justifyContent: 'center' },
    topbar: {
        backgroundColor: '#1e40af',
        paddingTop: 56, paddingBottom: 16, paddingHorizontal: 16,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    },
    backBtn: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center', justifyContent: 'center',
    },
    topbarTitle:     { fontSize: 16, fontWeight: '700', color: '#fff' },
    scroll:          { flex: 1 },
    scrollContent:   { padding: 16, paddingBottom: 32 },
    card: {
        backgroundColor: '#fff', borderRadius: 16,
        padding: 20, marginBottom: 16,
        borderWidth: 1, borderColor: '#f1f5f9',
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
    },
    sectionLabel: {
        fontSize: 12, fontWeight: '700', color: '#94a3b8',
        textTransform: 'uppercase', letterSpacing: 0.5,
        marginBottom: 16,
    },
    hint2: {
        fontSize: 12, color: '#94a3b8', marginBottom: 16, marginTop: -10,
    },
    field:           { marginBottom: 16 },
    label: {
        fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 6,
    },
    hint: {
        fontSize: 11, color: '#94a3b8', marginTop: 4,
    },
    input: {
        borderWidth: 1.5, borderColor: '#e2e8f0', borderRadius: 12,
        padding: 12, fontSize: 14, color: '#0f172a', backgroundColor: '#f8fafc',
    },
    inputDisabled:   { color: '#94a3b8', backgroundColor: '#f1f5f9' },
    textarea:        { height: 80, textAlignVertical: 'top' },
    passwordWrap: {
        flexDirection: 'row', alignItems: 'center',
        borderWidth: 1.5, borderColor: '#e2e8f0',
        borderRadius: 12, backgroundColor: '#f8fafc',
    },
    passwordInput:   { flex: 1, padding: 12, fontSize: 14, color: '#0f172a' },
    eyeBtn:          { padding: 12 },
    saveBtn: {
        backgroundColor: '#1d4ed8', borderRadius: 14,
        padding: 16, alignItems: 'center',
        shadowColor: '#1d4ed8', shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
    },
    saveBtnDisabled: { opacity: 0.7 },
    saveBtnInner:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
    saveBtnText:     { color: '#fff', fontSize: 15, fontWeight: '700' },
});