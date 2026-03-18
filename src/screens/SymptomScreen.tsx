import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Keyboard } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../constants/theme';
import { styles } from '../styles/styles';
import { PulsingLoader, DisclaimerFooter, DetailCard } from '../components/Common';
import { askAISymptoms } from '../api/ai';

export const SymptomScreen = ({ route, navigation }: any) => {
    const passedResult = route.params?.result;
    const [symptoms, setSymptoms] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(passedResult || null);

    useEffect(() => {
        if (passedResult) setResult(passedResult);
    }, [passedResult]);

    const handleAnalyze = async () => {
        if (!symptoms) return;
        setLoading(true);
        Keyboard.dismiss();
        const r = await askAISymptoms(symptoms);
        setResult(r);
        setLoading(false);
    };

    if (loading) return <PulsingLoader text="Analiz Ediliyor..." color={COLORS.primary} />;

    return (
        <View style={styles.container}>
            <View style={[styles.headerContainer, { backgroundColor: COLORS.primary }]}><TouchableOpacity onPress={() => navigation.goBack()}><Icon name="arrow-left" size={26} color="white" /></TouchableOpacity><Text style={styles.headerTitle}>Cilt Analizi</Text></View>
            <ScrollView style={styles.contentContainer}>
                {!result ? (
                    <>
                        <Text style={styles.label}>Cildindeki sorun nedir?</Text>
                        <TextInput style={styles.symptomInput} placeholder="Örn: Yüzümde kızarıklık ve kuruluk var..." value={symptoms} onChangeText={setSymptoms} multiline numberOfLines={4} />
                        <TouchableOpacity style={[styles.analyzeButton, { backgroundColor: COLORS.primary }]} onPress={handleAnalyze}><Text style={{ color: 'white', fontWeight: 'bold' }}>Analiz Et</Text></TouchableOpacity>
                    </>
                ) : (
                    <View style={{ paddingBottom: 50 }}>
                        <View style={[styles.resultHeader, { backgroundColor: result.urgency === 'YÜKSEK' ? '#FEE2E2' : '#F0F9FF' }]}><Text style={[styles.urgencyText, { color: result.urgency === 'YÜKSEK' ? 'red' : COLORS.text }]}>{result.urgency === 'YÜKSEK' ? '⚠️ DERMATOLOĞA GÖRÜNÜN' : result.possible_condition}</Text></View>
                        <DetailCard title="Bakım Önerisi" iconName="face-woman-shimmer" content={result.home_advice} />
                        <DisclaimerFooter />
                    </View>
                )}
            </ScrollView>
        </View>
    );
};
