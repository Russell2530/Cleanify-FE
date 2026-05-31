import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Image } from 'react-native';
import { router } from 'expo-router';
import { getToken } from '../utils/api';

export default function SplashScreen() {
    const fadeAnim  = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 50,
                friction: 7,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();

        setTimeout(async () => {
            const token = await getToken();
            if (token) {
                router.replace('/(tabs)');
            } else {
                router.replace('/login');
            }
        }, 2000);
    }, []);

    return (
        <View style={styles.container}>
            <Animated.View style={[
                styles.logoWrap,
                { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
            ]}>
                <View style={styles.iconBox}>
                    <Image
                        source={require('../assets/images/logoo.png')}
                        style={{ width: 80, height: 80, resizeMode: 'contain' }}
                    />
                </View>
            </Animated.View>

            <Animated.View style={[
                styles.textWrap,
                { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
            ]}>
                <Text style={styles.appName}>Cleanify</Text>
                <Text style={styles.appSub}>Laundry Management System</Text>
            </Animated.View>

            <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
                <Text style={styles.footerText}>© 2026 Cleanify</Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1e40af',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoWrap: {
        marginBottom: 24,
    },
    iconBox: {
        width: 96,
        height: 96,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    iconText: {
        fontSize: 44,
    },
    textWrap: {
        alignItems: 'center',
    },
    appName: {
        fontSize: 36,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: -1,
        marginBottom: 6,
    },
    appSub: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        fontWeight: '500',
    },
    footer: {
        position: 'absolute',
        bottom: 40,
    },
    footerText: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.3)',
    },
});