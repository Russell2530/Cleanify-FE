import { Tabs } from 'expo-router';
import { ShoppingBag, History, User } from 'lucide-react-native';
import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { View, Animated, TouchableOpacity, Text, StyleSheet } from 'react-native';
import api from '../../utils/api';

function useActiveCount() {
    const [activeCount, setActiveCount] = useState(0);

    const fetchCount = useCallback(async () => {
        try {
            const res = await api.get('/status-laundry');
            const active = res.data.filter((t: any) =>
                !['diambil', 'diterima'].includes(t.status)
            );
            setActiveCount(active.length);
        } catch (_) {}
    }, []);

    useEffect(() => {
        fetchCount();
        const interval = setInterval(fetchCount, 30000);
        return () => clearInterval(interval);
    }, [fetchCount]);

    return { activeCount, fetchCount };
}

function TabBar({ state, descriptors, navigation }: any) {
    const { activeCount } = useActiveCount();
    const tabs = [
        { name: 'index',   label: 'Cucian',  Icon: ShoppingBag, badge: activeCount },
        { name: 'history', label: 'Riwayat', Icon: History,      badge: 0 },
        { name: 'profile', label: 'Profil',  Icon: User,         badge: 0 },
    ];

    const scaleAnims = tabs.map(() => useState(new Animated.Value(1))[0]);

    const handlePress = (index: number, routeName: string, isFocused: boolean) => {
        Animated.sequence([
            Animated.timing(scaleAnims[index], {
                toValue: 1.3,
                duration: 120,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnims[index], {
                toValue: 1,
                duration: 120,
                useNativeDriver: true,
            }),
        ]).start();

        if (!isFocused) {
            navigation.navigate(routeName);
        }
    };

    return (
        <View style={styles.tabBar}>
            <View style={styles.tabBarInner}>
                {tabs.map((tab, index) => {
                    const isFocused = state.index === index;
                    const { Icon } = tab;

                    return (
                        <TouchableOpacity
                            key={tab.name}
                            onPress={() => handlePress(index, tab.name, isFocused)}
                            activeOpacity={0.8}
                            style={styles.tabItem}
                        >
                            <Animated.View
                                style={[
                                    styles.iconWrap,
                                    isFocused && styles.iconWrapActive,
                                    { transform: [{ scale: scaleAnims[index] }] },
                                ]}
                            >
                                <Icon
                                    size={22}
                                    color={isFocused ? '#fff' : '#94a3b8'}
                                />
                                {tab.badge > 0 && (
                                    <View style={styles.badge}>
                                        <Text style={styles.badgeText}>{tab.badge}</Text>
                                    </View>
                                )}
                            </Animated.View>
                            <Text style={[
                                styles.tabLabel,
                                isFocused && styles.tabLabelActive,
                            ]}>
                                {tab.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        position: 'absolute',
        bottom: 24,
        left: 20,
        right: 20,
        alignItems: 'center',
    },
    tabBarInner: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: 32,
        paddingVertical: 10,
        paddingHorizontal: 16,
        gap: 8,
        shadowColor: '#1d4ed8',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 24,
        elevation: 12,
        borderWidth: 1,
        borderColor: 'rgba(241,245,249,0.8)',
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        gap: 4,
    },
    iconWrap: {
        width: 48,
        height: 48,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconWrapActive: {
        backgroundColor: '#1d4ed8',
        shadowColor: '#1d4ed8',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 6,
    },
    tabLabel: {
        fontSize: 10,
        fontWeight: '600',
        color: '#94a3b8',
    },
    tabLabelActive: {
        color: '#1d4ed8',
    },
    badge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: '#ef4444',
        borderRadius: 99,
        minWidth: 18,
        height: 18,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
        borderWidth: 2,
        borderColor: '#fff',
    },
    badgeText: {
        fontSize: 9,
        fontWeight: '700',
        color: '#fff',
    },
});

export default function TabLayout() {
    return (
        <Tabs
            tabBar={(props) => <TabBar {...props} />}
            screenOptions={{
                headerShown: false,
            }}
            screenListeners={({ navigation }) => ({
                focus: () => {},
            })}
        >
            <Tabs.Screen name="index" />
            <Tabs.Screen name="history" />
            <Tabs.Screen name="profile" />
        </Tabs>
    );
}