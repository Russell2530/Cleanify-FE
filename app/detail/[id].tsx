import { useState, useEffect } from 'react';
import {
    View, Text, ScrollView, StyleSheet,
    ActivityIndicator, TouchableOpacity
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import {
    ArrowLeft, Receipt, User, Phone,
    MapPin, Shirt, CreditCard, Truck,
    Clock, CheckCircle, Waves, Wind, Package
} from 'lucide-react-native';
import api from '../../utils/api';

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: any; step: number }> = {
    antrian:       { label: 'Antrian',      color: '#854d0e', bg: '#fef9c3', icon: Clock,       step: 1 },
    dicuci:        { label: 'Dicuci',       color: '#1e40af', bg: '#dbeafe', icon: Waves,       step: 2 },
    disetrika:     { label: 'Disetrika',    color: '#6b21a8', bg: '#f3e8ff', icon: Wind,        step: 3 },
    'siap diambil':{ label: 'Siap Diambil', color: '#166534', bg: '#dcfce7', icon: CheckCircle, step: 4 },
    'siap diantar':{ label: 'Siap Diantar', color: '#155e75', bg: '#cffafe', icon: Package,     step: 4 },
    diantar:       { label: 'Diantar',      color: '#0369a1', bg: '#e0f2fe', icon: Truck,       step: 5 },
    diambil:       { label: 'Diambil',      color: '#475569', bg: '#f1f5f9', icon: CheckCircle, step: 6 },
    diterima:      { label: 'Diterima',     color: '#166534', bg: '#f0fdf4', icon: CheckCircle, step: 6 },
};

const STEPS = [
    { key: 'antrian',   label: 'Antrian',  icon: Clock },
    { key: 'dicuci',    label: 'Dicuci',   icon: Waves },
    { key: 'disetrika', label: 'Setrika',  icon: Wind },
    { key: 'siap',      label: 'Siap',     icon: Package },
    { key: 'proses',    label: 'Proses',   icon: Truck },
    { key: 'selesai',   label: 'Selesai',  icon: CheckCircle },
];

export default function DetailScreen() {
    const { id } = useLocalSearchParams();
    const [transaction, setTransaction] = useState<any>(null);
    const [profile, setProfile]         = useState<any>(null);
    const [loading, setLoading]         = useState(true);

    useEffect(() => {
        fetchDetail();
    }, []);

    const fetchDetail = async () => {
        try {
            const [trxRes, profileRes] = await Promise.all([
                api.get('/status-laundry'),
                api.get('/profile'),
            ]);
            const found = trxRes.data.find((t: any) => String(t.id) === String(id));
            setTransaction(found);
            setProfile(profileRes.data.user);
        } catch (err: any) {
            if (err.response?.status === 401) router.replace('/login');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#1d4ed8" />
            </View>
        );
    }

    if (!transaction) {
        return (
            <View style={styles.center}>
                <Text style={{ color: '#94a3b8' }}>Transaksi tidak ditemukan.</Text>
            </View>
        );
    }

    const cfg   = STATUS_CONFIG[transaction.status] || STATUS_CONFIG['antrian'];
    const step  = cfg.step;
    const StatusIcon = cfg.icon;

    return (
        <View style={styles.container}>

            {/* Topbar */}
            <View style={styles.topbar}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <ArrowLeft size={20} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.topbarTitle}>Detail Transaksi</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >

                {/* Status Hero */}
                <View style={[styles.heroCard, { borderColor: cfg.color + '30' }]}>
                    <View style={[styles.heroIcon, { backgroundColor: cfg.bg }]}>
                        <StatusIcon size={28} color={cfg.color} />
                    </View>
                    <Text style={styles.heroInvoice}>{transaction.invoice_code}</Text>
                    <View style={[styles.heroBadge, { backgroundColor: cfg.bg }]}>
                        <Text style={[styles.heroBadgeText, { color: cfg.color }]}>{cfg.label}</Text>
                    </View>

                    {/* Progress */}
                    <View style={styles.progressWrap}>
                        <View style={styles.progressTrack}>
                            <View style={[styles.progressFill, { width: `${(step / 6) * 100}%` }]} />
                        </View>
                        <View style={styles.progressSteps}>
                            {STEPS.map((s, i) => {
                                const StepIcon = s.icon;
                                const active = i + 1 <= step;
                                return (
                                    <View key={i} style={styles.stepItem}>
                                        <View style={[styles.stepDot, active ? styles.stepDotActive : styles.stepDotInactive]}>
                                            <StepIcon size={8} color={active ? '#fff' : '#cbd5e1'} />
                                        </View>
                                        <Text style={[styles.stepLabel, active ? styles.stepLabelActive : styles.stepLabelInactive]}>
                                            {s.label}
                                        </Text>
                                    </View>
                                );
                            })}
                        </View>
                    </View>
                </View>

                {/* Info Transaksi */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Info Transaksi</Text>
                    <View style={styles.infoCard}>

                        <InfoRow
                            icon={<Receipt size={16} color="#1d4ed8" />}
                            iconBg="#eff6ff"
                            label="Layanan"
                            value={transaction.service?.service_name ?? '-'}
                        />
                        <View style={styles.divider} />
                        <InfoRow
                            icon={<CreditCard size={16} color="#d97706" />}
                            iconBg="#fef9c3"
                            label="Total Harga"
                            value={`Rp ${Number(transaction.total_price).toLocaleString('id-ID')}`}
                        />
                        <View style={styles.divider} />
                        <InfoRow
                            icon={<CreditCard size={16} color="#16a34a" />}
                            iconBg="#f0fdf4"
                            label="Metode Bayar"
                            value={transaction.payment_method === 'cash' ? 'Cash' : 'Transfer Bank'}
                        />
                        <View style={styles.divider} />
                        <InfoRow
                            icon={<CheckCircle size={16} color={transaction.payment_status === 'paid' ? '#16a34a' : '#dc2626'} />}
                            iconBg={transaction.payment_status === 'paid' ? '#f0fdf4' : '#fee2e2'}
                            label="Status Bayar"
                            value={transaction.payment_status === 'paid' ? 'Lunas ✓' : 'Belum Lunas'}
                            valueColor={transaction.payment_status === 'paid' ? '#16a34a' : '#dc2626'}
                        />

                    </View>
                </View>

                {/* Timeline */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Timeline Status</Text>
                    <View style={styles.infoCard}>
                        {[
                            { key: 'antrian',       label: 'Antrian',       desc: 'Laundry masuk antrian',           icon: Clock },
                            { key: 'dicuci',        label: 'Dicuci',        desc: 'Pakaian sedang dicuci',            icon: Waves },
                            { key: 'disetrika',     label: 'Disetrika',     desc: 'Pakaian sedang disetrika',         icon: Wind },
                            { key: 'siap',          label: 'Siap',          desc: 'Pakaian siap diambil/diantar',     icon: Package },
                            { key: 'proses',        label: 'Proses',        desc: 'Sedang dalam proses pengiriman',   icon: Truck },
                            { key: 'selesai',       label: 'Selesai',       desc: 'Laundry sudah selesai',            icon: CheckCircle },
                        ].map((s, i, arr) => {
                            const cfg     = STATUS_CONFIG[transaction.status];
                            const curStep = cfg?.step || 1;
                            const active  = i + 1 <= curStep;
                            const Icon    = s.icon;
                            const isLast  = i === arr.length - 1;

                            return (
                                <View key={i} style={styles.timelineItem}>
                                    <View style={styles.timelineLeft}>
                                        <View style={[
                                            styles.timelineDot,
                                            active ? styles.timelineDotActive : styles.timelineDotInactive
                                        ]}>
                                            <Icon size={12} color={active ? '#fff' : '#cbd5e1'} />
                                        </View>
                                        {!isLast && (
                                            <View style={[
                                                styles.timelineLine,
                                                active ? styles.timelineLineActive : styles.timelineLineInactive
                                            ]} />
                                        )}
                                    </View>
                                    <View style={styles.timelineContent}>
                                        <Text style={[
                                            styles.timelineLabel,
                                            active ? styles.timelineLabelActive : styles.timelineLabelInactive
                                        ]}>
                                            {s.label}
                                        </Text>
                                        <Text style={styles.timelineDesc}>{s.desc}</Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>
                </View>

                {/* Info Pengiriman */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Pengiriman</Text>
                    <View style={styles.infoCard}>
                        <InfoRow
                            icon={<Truck size={16} color="#0369a1" />}
                            iconBg="#e0f2fe"
                            label="Tipe Pengiriman"
                            value={transaction.delivery_type === 'diantar' ? 'Diantar ke Alamat' : 'Ambil Sendiri'}
                        />
                        {transaction.delivery_type === 'diantar' && (
                            <>
                                <View style={styles.divider} />
                                <InfoRow
                                    icon={<MapPin size={16} color="#9333ea" />}
                                    iconBg="#fdf4ff"
                                    label="Alamat"
                                    value={transaction.customer?.address ?? '-'}
                                />
                            </>
                        )}
                    </View>
                </View>

                {/* Info Pelanggan */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Pelanggan</Text>
                    <View style={styles.infoCard}>
                        <InfoRow
                            icon={<User size={16} color="#1d4ed8" />}
                            iconBg="#eff6ff"
                            label="Nama"
                            value={profile?.name ?? '-'}
                        />
                        <View style={styles.divider} />
                        <InfoRow
                            icon={<Phone size={16} color="#16a34a" />}
                            iconBg="#f0fdf4"
                            label="No HP"
                            value={profile?.customer?.phone ?? '-'}
                        />
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

function InfoRow({ icon, iconBg, label, value, valueColor }: {
    icon: any; iconBg: string; label: string; value: string; valueColor?: string;
}) {
    return (
        <View style={styles.infoRow}>
            <View style={[styles.infoIcon, { backgroundColor: iconBg }]}>
                {icon}
            </View>
            <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>{label}</Text>
                <Text style={[styles.infoValue, valueColor ? { color: valueColor } : {}]}>
                    {value}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container:         { flex: 1, backgroundColor: '#f8fafc' },
    center:            { flex: 1, alignItems: 'center', justifyContent: 'center' },
    topbar: {
        backgroundColor: '#1e40af',
        paddingTop: 56,
        paddingBottom: 16,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backBtn: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center', justifyContent: 'center',
    },
    topbarTitle:       { fontSize: 16, fontWeight: '700', color: '#fff' },
    scroll:            { flex: 1 },
    scrollContent:     { padding: 16, paddingBottom: 32 },
    heroCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1.5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    heroIcon: {
        width: 64, height: 64, borderRadius: 20,
        alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    },
    heroInvoice:       { fontSize: 20, fontWeight: '700', color: '#0f172a', marginBottom: 8 },
    heroBadge:         { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 99, marginBottom: 20 },
    heroBadgeText:     { fontSize: 13, fontWeight: '700' },
    progressWrap:      { width: '100%' },
    progressTrack: {
        height: 8, backgroundColor: '#f1f5f9',
        borderRadius: 99, marginBottom: 12, overflow: 'hidden',
    },
    progressFill:      { height: '100%', backgroundColor: '#1d4ed8', borderRadius: 99 },
    progressSteps:     { flexDirection: 'row', justifyContent: 'space-between' },
    stepItem:          { alignItems: 'center', gap: 4, flex: 1 },
    stepDot: {
        width: 20, height: 20, borderRadius: 99,
        alignItems: 'center', justifyContent: 'center',
    },
    stepDotActive:     { backgroundColor: '#1d4ed8' },
    stepDotInactive:   { backgroundColor: '#e2e8f0' },
    stepLabel:         { fontSize: 9, fontWeight: '600', textAlign: 'center' },
    stepLabelActive:   { color: '#1d4ed8' },
    stepLabelInactive: { color: '#cbd5e1' },
    section:           { marginBottom: 16 },
    sectionTitle: {
        fontSize: 12, fontWeight: '700', color: '#94a3b8',
        textTransform: 'uppercase', letterSpacing: 0.5,
        marginBottom: 8, marginLeft: 4,
    },
    infoCard: {
        backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden',
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
        borderWidth: 1, borderColor: '#f1f5f9',
    },
    infoRow:           { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
    infoIcon: {
        width: 36, height: 36, borderRadius: 10,
        alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    },
    infoContent:       { flex: 1 },
    infoLabel:         { fontSize: 11, color: '#94a3b8', fontWeight: '500', marginBottom: 2 },
    infoValue:         { fontSize: 14, fontWeight: '600', color: '#0f172a', textTransform: 'capitalize' },
    divider:           { height: 1, backgroundColor: '#f8fafc', marginLeft: 64 },

    timelineItem:          { flexDirection: 'row', paddingHorizontal: 16 },
    timelineLeft:          { alignItems: 'center', marginRight: 14 },
    timelineDot: {
        width: 32, height: 32, borderRadius: 99,
        alignItems: 'center', justifyContent: 'center',
        marginTop: 12,
    },
    timelineDotActive:     { backgroundColor: '#1d4ed8' },
    timelineDotInactive:   { backgroundColor: '#e2e8f0' },
    timelineLine:          { width: 2, flex: 1, minHeight: 16, marginVertical: 2 },
    timelineLineActive:    { backgroundColor: '#1d4ed8' },
    timelineLineInactive:  { backgroundColor: '#e2e8f0' },
    timelineContent:       { flex: 1, paddingVertical: 12, paddingBottom: 16 },
    timelineLabel:         { fontSize: 14, fontWeight: '700', marginBottom: 2 },
    timelineLabelActive:   { color: '#0f172a' },
    timelineLabelInactive: { color: '#cbd5e1' },
    timelineDesc:          { fontSize: 12, color: '#94a3b8' },
});