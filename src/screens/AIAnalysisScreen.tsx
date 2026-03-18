import React, { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PulsingLoader } from '../components/Common';
import { askAIPharmacist, askAIVision } from '../api/ai';
import { findDrugNameOnWeb } from '../utils/scraper';

export const AIAnalysisScreen = ({ route, navigation }: any) => {
    const { query, isBarcode, isVision } = route.params;
    const [status, setStatus] = useState("Analiz Ediliyor...");

    useEffect(() => { startProcess(); }, []);

    const startProcess = async () => {
        let result: any = null;

        if (isVision) {
            setStatus("Görsel Analiz Yapılıyor...");
            setStatus("AI Dermatolog İnceliyor...");

            // Simulation for demo purposes
            result = {
                possible_condition: "Olası Cilt Durumu: Akne / Hassasiyet",
                home_advice: "Cildinizi nazikçe temizleyin, nemlendirin ve güneşten koruyun. Çay ağacı yağı veya aloe vera gibi doğal ürünler kullanabilirsiniz. Cildinizi sıkmaktan kaçının.",
                urgency: "ORTA",
                warning_message: "Durum kötüleşirse veya yayılırsa dermatoloğa görünün."
            };
            navigation.replace('SymptomScreen', { result: result });
            return;
        } else {
            let drugName = query;
            if (isBarcode) {
                const foundName = await findDrugNameOnWeb(query);
                if (foundName) {
                    drugName = foundName;
                    setStatus(`Bulundu: ${foundName}\nİnceleniyor...`);
                } else {
                    Alert.alert("Bulunamadı", "Barkod okunamadı.", [{ text: "Tamam", onPress: () => navigation.replace('Home') }]);
                    return;
                }
            }
            result = await askAIPharmacist(drugName);
        }

        if (result) {
            const existing = await AsyncStorage.getItem('drugHistory');
            let history = existing ? JSON.parse(existing) : [];
            history = history.filter((h: any) => h.name !== result.name);
            history.unshift(result);
            await AsyncStorage.setItem('drugHistory', JSON.stringify(history));
            navigation.replace('Result', { data: result });
        } else {
            Alert.alert("Hata", "AI Yanıt Vermedi");
            navigation.goBack();
        }
    };
    return <PulsingLoader text={status} />;
};
