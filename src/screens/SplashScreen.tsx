import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, StatusBar, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../constants/theme';
import { styles } from '../styles/styles';

export const SplashScreen = ({ navigation }: any) => {
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
            Animated.loop(
                Animated.sequence([
                    Animated.timing(scaleAnim, { toValue: 1.1, duration: 1500, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
                    Animated.timing(scaleAnim, { toValue: 0.9, duration: 1500, useNativeDriver: true, easing: Easing.inOut(Easing.ease) })
                ])
            )
        ]).start();

        const timer = setTimeout(() => {
            navigation.replace('Home');
        }, 3500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.splashContainer}>
            <StatusBar hidden />
            <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }], alignItems: 'center' }}>
                <View style={styles.splashIconBox}>
                    <Icon name="face-recognition" size={80} color={COLORS.primary} />
                </View>
                <Text style={styles.splashTitle}>Cilt Dedektifi</Text>
                <Text style={styles.splashSubtitle}>AI Destekli Dermatoloji Asistanı</Text>
            </Animated.View>
            <View style={styles.splashFooter}>
                <ActivityIndicator size="small" color="white" style={{ marginBottom: 10 }} />
                <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>v1.0 • Yükleniyor...</Text>
            </View>
        </View>
    );
};
