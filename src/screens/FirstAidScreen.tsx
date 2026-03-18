import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Keyboard } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../constants/theme';
import { styles } from '../styles/styles';
import { PulsingLoader, DisclaimerFooter } from '../components/Common';
import { askAIFirstAid } from '../api/ai';

export const FirstAidScreen = ({ navigation }: any) => {
    const [query, setQuery] = useState(''); const [loading, setLoading] = useState(false); const [result, setResult] = useState<any>(null);
    const quickActions = ["Güneş Yanığı", "Kızarıklık", "Akne", "Kaşıntı", "Egzama", "Tahriş"];
    const handleAnalyze = async (text: string) => { if (!text) return; setQuery(text); setLoading(true); Keyboard.dismiss(); const r = await askAIFirstAid(text); setResult(r); setLoading(false); };
    if (loading) return <PulsingLoader text="Bilgi Toplanıyor..." color={COLORS.primary} />;
    return (
        <View style={styles.container}>
            <View style={[styles.headerContainer, { backgroundColor: COLORS.primary }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}><Icon name="arrow-left" size={26} color="white" /></TouchableOpacity>
                <Text style={styles.headerTitle}>Cilt İlk Yardım</Text>
            </View>
            <ScrollView style={styles.contentContainer}>
                {!result ? (
                    <>
                        <Text style={styles.label}>Hızlı Seçim</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 }}>{quickActions.map((a, i) => <TouchableOpacity key={i} style={[styles.quickChip, { backgroundColor: '#E0F2FE', borderColor: '#BAE6FD' }]} onPress={() => handleAnalyze(a)}><Text style={{ color: COLORS.primary, fontWeight: '600' }}>{a}</Text></TouchableOpacity>)}</View>
                        <TextInput style={styles.symptomInput} placeholder="Durumu yaz..." value={query} onChangeText={setQuery} multiline numberOfLines={3} />
                        <TouchableOpacity style={[styles.analyzeButton, { backgroundColor: COLORS.primary }]} onPress={() => handleAnalyze(query)}><Text style={{ color: 'white', fontWeight: 'bold' }}>Bilgi Al</Text></TouchableOpacity>
                    </>
                ) : (
                    <View style={{ paddingBottom: 50 }}>
                        <View style={styles.resultHeaderBox}><Icon name="medical-bag" size={40} color={COLORS.primary} /><Text style={styles.emergencyTitle}>{result.title}</Text></View>
                        {result.call_112_if && <View style={[styles.criticalBox, { backgroundColor: COLORS.primary }]}><Text style={{ color: 'white', fontWeight: 'bold' }}>⚠️ NE ZAMAN DOKTORA GİTMELİ?</Text><Text style={{ color: 'white' }}>{result.call_112_if}</Text></View>}
                        <Text style={styles.stepTitle}>ÖNERİLEN ADIMLAR:</Text>
                        {result.steps?.map((s: string, i: number) => <View key={i} style={styles.stepRow}><View style={[styles.stepNumber, { backgroundColor: COLORS.primary }]}><Text style={{ color: 'white' }}>{i + 1}</Text></View><Text style={styles.stepText}>{s}</Text></View>)}
                        <DisclaimerFooter />
                    </View>
                )}
            </ScrollView>
        </View>
    );
};
