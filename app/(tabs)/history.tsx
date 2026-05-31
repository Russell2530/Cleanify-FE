import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import {
    View, Text, ScrollView, StyleSheet,
    RefreshControl, ActivityIndicator, TouchableOpacity
} from 'react-native';
import { router } from 'expo-router';
import { History, CheckCircle, ChevronRight } from 'lucide-react-native';
import api from '../../utils/api';

export default function HistoryScreen() {
    const [transactions, setTransactions] = useState<any[]>([]);
    const [loading, setLoading]           = useState(true);
    const [refreshing, setRefreshing]     = useState(false);

    const fetchHistory = async () => {
        try {
            const res = await api.get('/status-laundry');
            const done = res.data.filter((t: any) =>
                ['diambil', 'diterima'].includes(t.status)
            );
            setTransactions(done);
        } catch (err: any) {
            if (err.response?.status === 401) router.replace('/login');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchHistory();
        }, [])
    );

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchHistory();
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#1d4ed8" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.topbar}>
                <View>
                    <Text style={styles.topbarTitle}>Riwayat</Text>
                    <Text style={styles.topbarSub}>{transactions.length} transaksi selesai</Text>
                </View>
            </View>

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={['#1d4ed8']}
                        tintColor="#1d4ed8"
                    />
                }
                showsVerticalScrollIndicator={false}
            >
                {transactions.length === 0 ? (
                    <View style={styles.emptyWrap}>
                        <View style={styles.emptyIcon}>
                            <History size={40} color="#94a3b8" />
                        </View>
                        <Text style={styles.emptyTitle}>Belum ada riwayat</Text>
                        <Text style={styles.emptySub}>
                            Transaksi yang sudah selesai akan muncul di sini
                        </Text>
                    </View>
                ) : (
                    transactions.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.card}
                            onPress={() => router.push(`/detail/${item.id}`)}
                            activeOpacity={0.8}
                        >
                            <View style={styles.cardLeft}>
                                <View style={styles.iconWrap}>
                                    <CheckCircle size={20} color="#16a34a" />
                                </View>
                                <View>
                                    <Text style={styles.invoice}>{item.invoice_code}</Text>
                                    <Text style={styles.service} numberOfLines={1}>
                                        {item.service?.service_name ?? '-'}
                                    </Text>
                                    <Text style={styles.date}>
                                        {new Date(item.created_at).toLocaleDateString('id-ID', {
                                            day: 'numeric', month: 'long', year: 'numeric'
                                        })}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.cardRight}>
                                <Text style={styles.price}>
                                    Rp {Number(item.total_price).toLocaleString('id-ID')}
                                </Text>
                                <View style={[
                                    styles.badge,
                                    { backgroundColor: item.status === 'diterima' ? '#f0fdf4' : '#f1f5f9' }
                                ]}>
                                    <Text style={[
                                        styles.badgeText,
                                        { color: item.status === 'diterima' ? '#16a34a' : '#475569' }
                                    ]}>
                                        {item.status === 'diterima' ? 'Diterima' : 'Diambil'}
                                    </Text>
                                </View>
                                <ChevronRight size={16} color="#94a3b8" />
                            </View>
                        </TouchableOpacity>
                    ))
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container:    { flex: 1, backgroundColor: '#f8fafc' },
    center:       { flex: 1, alignItems: 'center', justifyContent: 'center' },
    topbar: {
        backgroundColor: '#1e40af',
        paddingTop: 56, paddingBottom: 20, paddingHorizontal: 20,
    },
    topbarTitle:  { fontSize: 20, fontWeight: '700', color: '#fff', letterSpacing: -0.5 },
    topbarSub:    { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
    scroll:       { flex: 1 },
    scrollContent:{ padding: 16, paddingBottom: 110 },
    emptyWrap:    { alignItems: 'center', paddingTop: 60 },
    emptyIcon: {
        width: 80, height: 80, borderRadius: 24,
        backgroundColor: '#f1f5f9',
        alignItems: 'center', justifyContent: 'center', marginBottom: 16,
    },
    emptyTitle:   { fontSize: 16, fontWeight: '700', color: '#334155', marginBottom: 6 },
    emptySub:     { fontSize: 13, color: '#94a3b8', textAlign: 'center' },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    cardLeft:     { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
    iconWrap: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: '#f0fdf4',
        alignItems: 'center', justifyContent: 'center',
    },
    invoice:      { fontSize: 14, fontWeight: '700', color: '#1d4ed8', marginBottom: 2 },
    service:      { fontSize: 12, color: '#64748b', textTransform: 'capitalize', marginBottom: 2 },
    date:         { fontSize: 11, color: '#94a3b8' },
    cardRight:    { alignItems: 'flex-end', gap: 4 },
    price:        { fontSize: 13, fontWeight: '700', color: '#0f172a' },
    badge:        { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
    badgeText:    { fontSize: 10, fontWeight: '700' },
});