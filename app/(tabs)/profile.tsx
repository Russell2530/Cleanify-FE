import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import {
    View, Text, StyleSheet, TouchableOpacity,
    ActivityIndicator, Alert, ScrollView
} from 'react-native';
import { router } from 'expo-router';
import { User, Mail, Phone, MapPin, LogOut, ShoppingBag, ChevronRight, Pencil } from 'lucide-react-native';
import api, { removeToken } from '../../utils/api';
import { showSuccess, showError } from '../../utils/toast';

export default function ProfileScreen() {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
            fetchProfile();
        }, [])
    );

    const fetchProfile = async () => {
        try {
            const res = await api.get('/profile');
            setProfile(res.data.user);
        } catch (err: any) {
            if (err.response?.status === 401) {
                router.replace('/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
      Alert.alert(
          'Logout',
          'Yakin ingin keluar dari Cleanify?',
          [
              { text: 'Batal', style: 'cancel' },
              {
                  text: 'Ya, Logout',
                  style: 'destructive',
                  onPress: async () => {
                      try {
                          await api.post('/logout');
                          showSuccess('Sampai jumpa lagi!');
                      } catch (_) {}
                      await removeToken();
                      router.replace('/login');
                  }
              }
          ]
      );
  };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#1d4ed8" />
            </View>
        );
    }

    return (
        <View style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.avatarWrap}>
                    <Text style={styles.avatarText}>
                        {profile?.name?.charAt(0).toUpperCase() ?? 'U'}
                    </Text>
                </View>
                <Text style={styles.name}>{profile?.name ?? '-'}</Text>
                <View style={styles.roleBadge}>
                    <Text style={styles.roleText}>Pelanggan</Text>
                </View>
                <TouchableOpacity
                    onPress={() => router.push('/edit-profile')}
                    style={{
                        marginTop: 12,
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        paddingHorizontal: 16,
                        paddingVertical: 6,
                        borderRadius: 99,
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 6,
                    }}
                    activeOpacity={0.8}
                >
                    <Pencil size={14} color="#fff" />
                    <Text style={{ fontSize: 12, color: '#fff', fontWeight: '600' }}>Edit Profil</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >

                {/* Info Card */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Informasi Akun</Text>
                    <View style={styles.infoCard}>

                        <View style={styles.infoRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#eff6ff' }]}>
                                <User size={16} color="#1d4ed8" />
                            </View>
                            <View style={styles.infoContent}>
                                <Text style={styles.infoLabel}>Nama Lengkap</Text>
                                <Text style={styles.infoValue}>{profile?.name ?? '-'}</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#f0fdf4' }]}>
                                <Mail size={16} color="#16a34a" />
                            </View>
                            <View style={styles.infoContent}>
                                <Text style={styles.infoLabel}>Email</Text>
                                <Text style={styles.infoValue}>{profile?.email ?? '-'}</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#fef9c3' }]}>
                                <Phone size={16} color="#d97706" />
                            </View>
                            <View style={styles.infoContent}>
                                <Text style={styles.infoLabel}>No HP</Text>
                                <Text style={styles.infoValue}>
                                    {profile?.customer?.phone ?? '-'}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#fdf4ff' }]}>
                                <MapPin size={16} color="#9333ea" />
                            </View>
                            <View style={styles.infoContent}>
                                <Text style={styles.infoLabel}>Alamat</Text>
                                <Text style={styles.infoValue}>
                                    {profile?.customer?.address ?? '-'}
                                </Text>
                            </View>
                        </View>

                    </View>
                </View>

                {/* Menu */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Menu</Text>
                    <View style={styles.infoCard}>

                        <TouchableOpacity
                            style={styles.menuRow}
                            onPress={() => router.push('/(tabs)')}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.infoIcon, { backgroundColor: '#eff6ff' }]}>
                                <ShoppingBag size={16} color="#1d4ed8" />
                            </View>
                            <Text style={styles.menuText}>Cucian Saya</Text>
                            <ChevronRight size={16} color="#94a3b8" />
                        </TouchableOpacity>

                    </View>
                </View>

                {/* Logout */}
                <TouchableOpacity
                    style={styles.logoutBtn}
                    onPress={handleLogout}
                    activeOpacity={0.8}
                >
                    <LogOut size={18} color="#dc2626" />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <Text style={styles.version}>Cleanify v1.0.0</Text>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    header: {
        backgroundColor: '#1e40af',
        paddingTop: 56,
        paddingBottom: 28,
        alignItems: 'center',
    },
    avatarWrap: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    avatarText: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 8,
    },
    roleBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 14,
        paddingVertical: 4,
        borderRadius: 99,
    },
    roleText: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '600',
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 120,
    },
    section: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        color: '#94a3b8',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 8,
        marginLeft: 4,
    },
    infoCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 12,
    },
    infoIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    infoContent: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 11,
        color: '#94a3b8',
        fontWeight: '500',
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#0f172a',
    },
    divider: {
        height: 1,
        backgroundColor: '#f8fafc',
        marginLeft: 64,
    },
    menuRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 12,
    },
    menuText: {
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
        color: '#0f172a',
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#fff',
        borderRadius: 14,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1.5,
        borderColor: '#fee2e2',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    logoutText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#dc2626',
    },
    version: {
        textAlign: 'center',
        fontSize: 12,
        color: '#cbd5e1',
    },
});