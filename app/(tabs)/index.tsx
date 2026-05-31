import { useState, useEffect, useCallback } from 'react';
import {
    View, Text, ScrollView, StyleSheet,
    RefreshControl, ActivityIndicator, TouchableOpacity
} from 'react-native';
import { router } from 'expo-router';
import {
    ShoppingBag, Clock, Waves, Wind,
    CheckCircle, Truck, Package, RefreshCw,
    ChevronRight
} from 'lucide-react-native';
import api from '../../utils/api';
import { showError } from '../../utils/toast';

const STATUS_CONFIG: Record<string, {
    label: string;
    color: string;
    bg: string;
    icon: any;
    step: number;
}> = {
    antrian:       { label: 'Antrian',      color: '#854d0e', bg: '#fef9c3', icon: Clock,       step: 1 },
    dicuci:        { label: 'Dicuci',       color: '#1e40af', bg: '#dbeafe', icon: Waves,       step: 2 },
    disetrika:     { label: 'Disetrika',    color: '#6b21a8', bg: '#f3e8ff', icon: Wind,        step: 3 },
    'siap diambil':{ label: 'Siap Diambil', color: '#166534', bg: '#dcfce7', icon: CheckCircle, step: 4 },
    'siap diantar':{ label: 'Siap Diantar', color: '#155e75', bg: '#cffafe', icon: Package,     step: 4 },
    diantar:       { label: 'Diantar',      color: '#0369a1', bg: '#e0f2fe', icon: Truck,       step: 5 },
    diambil:       { label: 'Diambil',      color: '#475569', bg: '#f1f5f9', icon: CheckCircle, step: 6 },
    diterima:      { label: 'Diterima',     color: '#166534', bg: '#f0fdf4', icon: CheckCircle, step: 6 },
};

const STEPS = ['Antrian', 'Dicuci', 'Setrika', 'Siap', 'Proses', 'Selesai'];

function StatusBadge({ status }: { status: string }) {
    const cfg = STATUS_CONFIG[status] || { label: status, color: '#475569', bg: '#f1f5f9', icon: Clock };
    const Icon = cfg.icon;
    return (
        <View style={[styles.badge, { backgroundColor: cfg.bg }]}>
            <Icon size={12} color={cfg.color} />
            <Text style={[styles.badgeText, { color: cfg.color }]}>{cfg.label}</Text>
        </View>
    );
}

function ProgressBar({ status }: { status: string }) {
    const cfg = STATUS_CONFIG[status];
    const step = cfg?.step || 1;
    const total = 6;
    const percent = Math.min((step / total) * 100, 100);

    return (
        <View style={styles.progressWrap}>
            <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${percent}%` }]} />
            </View>
            <View style={styles.progressSteps}>
                {STEPS.map((s, i) => (
                    <View key={i} style={styles.stepItem}>
                        <View style={[
                            styles.stepDot,
                            i + 1 <= step ? styles.stepDotActive : styles.stepDotInactive
                        ]}>
                            {i + 1 <= step && <View style={styles.stepDotInner} />}
                        </View>
                        <Text style={[
                            styles.stepLabel,
                            i + 1 <= step ? styles.stepLabelActive : styles.stepLabelInactive
                        ]} numberOfLines={1}>{s}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

function TransactionCard({ item }: { item: any }) {
    const isSelesai = ['diambil', 'diterima'].includes(item.status);

    return (
        <TouchableOpacity
            style={[styles.card, isSelesai && styles.cardDone]}
            onPress={() => router.push(`/detail/${item.id}`)}
            activeOpacity={0.8}
        >
            {/* Header Card */}
            <View style={styles.cardHeader}>
                <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.invoiceCode}>{item.invoice_code}</Text>
                    <Text style={styles.serviceName} numberOfLines={1}>
                        {item.service?.service_name ?? '-'}
                    </Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 6 }}>
                    <StatusBadge status={item.status} />
                    <ChevronRight size={14} color="#94a3b8" />
                </View>
            </View>

            {/* Progress Bar */}
            <ProgressBar status={item.status} />

            {/* Info */}

            <View style={styles.cardInfo}>
                <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Total</Text>
                    <Text style={styles.infoValue}>
                        Rp {Number(item.total_price).toLocaleString('id-ID')}
                    </Text>
                </View>
                <View style={styles.infoDivider} />
                <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Metode</Text>
                    <Text style={styles.infoValue}>
                        {item.payment_method === 'cash' ? 'Cash' : 'Transfer'}
                    </Text>
                </View>
                <View style={styles.infoDivider} />
                <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Bayar</Text>
                    <Text style={[
                        styles.infoValue,
                        { color: item.payment_status === 'paid' ? '#16a34a' : '#dc2626' }
                    ]}>
                        {item.payment_status === 'paid' ? 'Lunas' : 'Pending'}
                    </Text>
                </View>
            </View>

            {/* Pengiriman */}
            <View style={styles.deliveryRow}>
                <Truck size={13} color="#94a3b8" />
                <Text style={styles.deliveryText}>
                    {item.delivery_type === 'diantar' ? 'Diantar ke alamat' : 'Ambil sendiri'}
                </Text>
            </View>
        </TouchableOpacity>
    );
}

export default function DashboardScreen() {
    const [transactions, setTransactions] = useState<any[]>([]);
    const [loading, setLoading]           = useState(true);
    const [refreshing, setRefreshing]     = useState(false);
    const [error, setError]               = useState('');

    const fetchTransactions = async () => {
      try {
          const res = await api.get('/status-laundry');
          setTransactions(res.data);
          setError('');
      } catch (err: any) {
          if (err.response?.status === 401) {
              router.replace('/login');
          } else {
              showError('Gagal memuat data. Tarik untuk refresh.');
              setError('Gagal memuat data. Tarik untuk refresh.');
          }
      } finally {
          setLoading(false);
          setRefreshing(false);
      }
  };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchTransactions();
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#1d4ed8" />
                <Text style={styles.loadingText}>Memuat data cucian...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.topbar}>
                <View>
                    <Text style={styles.topbarTitle}>Cucian Saya</Text>
                    <Text style={styles.topbarSub}>{transactions.length} transaksi</Text>
                </View>
                <TouchableOpacity onPress={onRefresh} style={styles.refreshBtn}>
                    <RefreshCw size={18} color="#fff" />
                </TouchableOpacity>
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
                {error ? (
                    <View style={styles.errorBox}>
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                ) : null}

                {transactions.length === 0 ? (
                    <View style={styles.emptyWrap}>
                        <View style={styles.emptyIcon}>
                            <ShoppingBag size={40} color="#94a3b8" />
                        </View>
                        <Text style={styles.emptyTitle}>Belum ada cucian</Text>
                        <Text style={styles.emptySub}>
                            Transaksi laundry kamu akan muncul di sini
                        </Text>
                    </View>
                ) : (
                    transactions.map((item) => (
                        <TransactionCard key={item.id} item={item} />
                    ))
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container:        { flex: 1, backgroundColor: '#f8fafc' },
    center:           { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' },
    loadingText:      { marginTop: 12, color: '#94a3b8', fontSize: 14 },
    topbar: {
        backgroundColor: '#1e40af',
        paddingTop: 56,
        paddingBottom: 20,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    topbarTitle:      { fontSize: 20, fontWeight: '700', color: '#fff', letterSpacing: -0.5 },
    topbarSub:        { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
    refreshBtn: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center', justifyContent: 'center',
    },
    scroll:           { flex: 1 },
    scrollContent:    { padding: 16, paddingBottom: 110 },
    errorBox:         { backgroundColor: '#fee2e2', borderRadius: 12, padding: 14, marginBottom: 16 },
    errorText:        { color: '#dc2626', fontSize: 13, fontWeight: '500', textAlign: 'center' },
    emptyWrap:        { alignItems: 'center', paddingTop: 60 },
    emptyIcon: {
        width: 80, height: 80, borderRadius: 24,
        backgroundColor: '#f1f5f9',
        alignItems: 'center', justifyContent: 'center', marginBottom: 16,
    },
    emptyTitle:       { fontSize: 16, fontWeight: '700', color: '#334155', marginBottom: 6 },
    emptySub:         { fontSize: 13, color: '#94a3b8', textAlign: 'center' },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 18,
        marginBottom: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    cardDone:         { opacity: 0.7 },
    cardHeader:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
    invoiceCode:      { fontSize: 15, fontWeight: '700', color: '#1d4ed8', marginBottom: 2 },
    serviceName:      { fontSize: 13, color: '#64748b', textTransform: 'capitalize' },
    badge: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        paddingHorizontal: 10, paddingVertical: 5, borderRadius: 99,
    },
    badgeText:        { fontSize: 11, fontWeight: '700' },
    progressWrap:     { marginBottom: 16 },
    progressTrack: {
        height: 6, backgroundColor: '#f1f5f9',
        borderRadius: 99, marginBottom: 10, overflow: 'hidden',
    },
    progressFill:     { height: '100%', backgroundColor: '#1d4ed8', borderRadius: 99 },
    progressSteps:    { flexDirection: 'row', justifyContent: 'space-between' },
    stepItem:         { alignItems: 'center', gap: 4, flex: 1 },
    stepDot: {
        width: 12, height: 12, borderRadius: 99,
        alignItems: 'center', justifyContent: 'center',
    },
    stepDotActive:    { backgroundColor: '#1d4ed8' },
    stepDotInactive:  { backgroundColor: '#e2e8f0' },
    stepDotInner:     { width: 4, height: 4, borderRadius: 99, backgroundColor: '#fff' },
    stepLabel:        { fontSize: 9, fontWeight: '600', textAlign: 'center' },
    stepLabelActive:  { color: '#1d4ed8' },
    stepLabelInactive:{ color: '#cbd5e1' },
    cardInfo: {
        flexDirection: 'row', backgroundColor: '#f8fafc',
        borderRadius: 12, padding: 12, marginBottom: 12,
    },
    infoItem:         { flex: 1, alignItems: 'center' },
    infoDivider:      { width: 1, backgroundColor: '#e2e8f0' },
    infoLabel:        { fontSize: 11, color: '#94a3b8', fontWeight: '500', marginBottom: 3 },
    infoValue:        { fontSize: 13, fontWeight: '700', color: '#0f172a', textTransform: 'capitalize' },
    deliveryRow:      { flexDirection: 'row', alignItems: 'center', gap: 6 },
    deliveryText:     { fontSize: 12, color: '#94a3b8', fontWeight: '500' },
});