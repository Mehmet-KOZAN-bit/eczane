import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../constants/theme';
import { styles } from '../styles/styles';

export const PulsingLoader = ({ text, color = COLORS.primary }: any) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(scaleAnim, { toValue: 1.1, duration: 800, useNativeDriver: true, easing: Easing.ease }),
                Animated.timing(scaleAnim, { toValue: 1, duration: 800, useNativeDriver: true, easing: Easing.ease })
            ])
        ).start();
    }, []);
    return (
        <View style={styles.centerBox}>
            <Animated.View style={[styles.loaderCircle, { transform: [{ scale: scaleAnim }], backgroundColor: color === COLORS.purple ? '#EDE9FE' : (color === COLORS.red ? '#FEE2E2' : '#D1FAE5') }]}>
                <Icon name={color === COLORS.purple ? "tea" : (color === COLORS.red ? "ambulance" : "robot-outline")} size={50} color={color} />
            </Animated.View>
            <Text style={styles.loaderText}>{text}</Text>
            <ActivityIndicator size="large" color={color} style={{ marginTop: 20 }} />
        </View>
    );
};

export const DisclaimerFooter = () => (
    <View style={styles.disclaimerContainer}>
        <Icon name="shield-alert-outline" size={18} color="#94A3B8" style={{ marginBottom: 5 }} />
        <Text style={styles.disclaimerText}>
            ⚠️ YASAL UYARI: Bu uygulama tıbbi tavsiye, teşhis veya tedavi yerine geçmez.
            Sunulan içerik sadece bilgilendirme amaçlıdır. Yapay zeka hata yapabilir.
            Acil durumda MUTLAKA bir sağlık uzmanına danışınız.
        </Text>
    </View>
);

export const RiskItem = ({ icon, label, status }: any) => {
    let bg = '#F1F5F9'; let text = COLORS.text; let iconColor = COLORS.subtext;
    if (status?.includes('Güvenli')) { bg = '#DCFCE7'; text = '#15803D'; iconColor = '#15803D'; }
    else if (status?.includes('Kullanma') || status?.includes('Risk')) { bg = '#FEE2E2'; text = '#B91C1C'; iconColor = '#B91C1C'; }
    else { bg = '#FEF3C7'; text = '#B45309'; iconColor = '#B45309'; }
    return (<View style={[styles.riskBox, { backgroundColor: bg }]}><Icon name={icon} size={32} color={iconColor} style={{ marginBottom: 5 }} /><Text style={styles.riskLabel}>{label}</Text><Text style={[styles.riskText, { color: text }]} numberOfLines={2}>{status || "?"}</Text></View>);
};

export const DetailCard = ({ title, iconName, content, isWarning }: any) => (
    <View style={[styles.detailCard, isWarning && { borderLeftColor: COLORS.danger, borderLeftWidth: 4 }]}><View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}><Icon name={iconName} size={22} color={isWarning ? COLORS.danger : COLORS.primary} style={{ marginRight: 10 }} /><Text style={styles.detailTitle}>{title}</Text></View><Text style={styles.detailText}>{content}</Text></View>
);
