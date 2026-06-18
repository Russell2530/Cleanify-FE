import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { getToken } from '../utils/api';

export default function SplashScreen() {
    const fadeAnim  = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const slideAnim = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 900,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 40,
                friction: 7,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 700,
                useNativeDriver: true,
            }),
        ]).start();

        setTimeout(async () => {
            const token = await getToken();
            router.replace(token ? '/(tabs)' : '/login');
        }, 2500);
    }, []);

    return (
        <LinearGradient
            colors={['#1e40af', '#3b82f6', '#93c5fd']}
            style={styles.container}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
        >
            <Animated.View style={[
                styles.center,
                {
                    opacity: fadeAnim,
                    transform: [{ scale: scaleAnim }, { translateY: slideAnim }]
                }
            ]}>
                <View style={styles.logoWrap}>
                    <Image
                        source={require('../assets/images/logos.png')}
                        style={styles.logo}
                    />
                </View>
                <Text style={styles.appName}>Cleanify</Text>
                <Text style={styles.appSub}>Laundry Management System</Text>
            </Animated.View>

            <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
                <Text style={styles.footerText}>© 2026 Cleanify</Text>
            </Animated.View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    center: {
        alignItems: 'center',
    },
    logoWrap: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    logo: {
        width: 70,
        height: 70,
        resizeMode: 'contain',
    },
    appName: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: -0.5,
        marginBottom: 6,
    },
    appSub: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.7)',
        fontWeight: '500',
    },
    footer: {
        position: 'absolute',
        bottom: 40,
    },
    footerText: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.4)',
    },
});