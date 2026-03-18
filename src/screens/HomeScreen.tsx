import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StatusBar, Modal, TouchableOpacity, TextInput, FlatList, Keyboard, Platform, Linking, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import mobileAds, { BannerAd, BannerAdSize, TestIds, InterstitialAd, AdEventType } from 'react-native-google-mobile-ads';
import { COLORS } from '../constants/theme';
import { styles } from '../styles/styles';

const adUnitIdInterstitial = TestIds.INTERSTITIAL;
const adUnitIdBanner = TestIds.BANNER;

const interstitial = InterstitialAd.createForAdRequest(adUnitIdInterstitial, {
    requestNonPersonalizedAdsOnly: true,
});

export const HomeScreen = ({ navigation }: any) => {
    const [history, setHistory] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showDisclaimer, setShowDisclaimer] = useState(false);
    const [interstitialLoaded, setInterstitialLoaded] = useState(false);

    useEffect(() => {
        mobileAds().initialize().then(adapterStatuses => console.log('Reklam SDK Başladı'));
        const unsubscribe = interstitial.addAdEventListener(AdEventType.LOADED, () => setInterstitialLoaded(true));
        interstitial.load();
        return () => { unsubscribe(); };
    }, []);

    const navigateWithAd = (screenName: string) => {
        if (interstitialLoaded) { interstitial.show(); interstitial.load(); navigation.navigate(screenName); }
        else { navigation.navigate(screenName); }
    };

    useFocusEffect(useCallback(() => { loadData(); checkDisclaimer(); }, []));

    const checkDisclaimer = async () => {
        const hasAccepted = await AsyncStorage.getItem('disclaimerAccepted_v1');
        if (!hasAccepted) setShowDisclaimer(true);
    };
    const acceptDisclaimer = async () => {
        await AsyncStorage.setItem('disclaimerAccepted_v1', 'true');
        setShowDisclaimer(false);
    };
    const loadData = async () => {
        const savedHistory = await AsyncStorage.getItem('drugHistory');
        if (savedHistory) setHistory(JSON.parse(savedHistory));
    };
    const clearHistory = async () => { await AsyncStorage.removeItem('drugHistory'); setHistory([]); };
    const handleManualSearch = () => {
        if (searchQuery.trim().length < 2) { Alert.alert("Uyarı", "Lütfen en az 2 harfli bir isim gir."); return; }
        Keyboard.dismiss(); navigation.navigate('AIAnalysis', { query: searchQuery, isBarcode: false, isVision: false });
    };

    const openPharmaciesOnDuty = () => {
        const query = "nöbetçi eczane";
        const url = Platform.select({ ios: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, android: `geo:0,0?q=${encodeURIComponent(query)}` });
        Linking.openURL(url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`).catch(err => Alert.alert("Hata", "Harita uygulaması açılamadı."));
    };

    const openNearestHospitals = () => {
        const query = "hastane";
        const url = Platform.select({ ios: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, android: `geo:0,0?q=${encodeURIComponent(query)}` });
        Linking.openURL(url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`).catch(err => Alert.alert("Hata", "Harita uygulaması açılamadı."));
    };

    const filteredHistory = history.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

            <Modal transparent={true} visible={showDisclaimer} animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Icon name="shield-alert" size={50} color={COLORS.danger} style={{ marginBottom: 15 }} />
                        <Text style={styles.modalTitle}>YASAL UYARI</Text>
                        <Text style={styles.modalText}>
                            Bu uygulama ("Cilt Dedektifi") bilgilendirme amaçlıdır.
                            {"\n\n"}
                            1. Tıbbi tavsiye, teşhis veya tedavi yerine geçmez.
                            {"\n"}
                            2. Herhangi bir tedavi uygulamadan önce <Text style={{ fontWeight: 'bold' }}>MUTLAKA DOKTORA DANIŞIN.</Text>
                            {"\n"}
                            3. Acil durumlarda en yakın sağlık kurumuna başvurun.
                        </Text>
                        <TouchableOpacity style={styles.acceptButton} onPress={acceptDisclaimer}>
                            <Text style={styles.acceptButtonText}>Okudum & Kabul Ediyorum</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <View style={styles.headerContainer}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View><Text style={styles.headerTitle}>Cilt Dedektifi</Text><Text style={styles.headerSubtitle}>Akıllı Cilt Analizi & Bakım</Text></View>
                    <TouchableOpacity onPress={() => navigation.navigate('SOSScreen')} style={styles.sosButtonHeader}>
                        <Text style={styles.sosTextHeader}>SOS</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.contentContainer}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                    <TouchableOpacity style={[styles.featureCard, { backgroundColor: COLORS.primary, flex: 1, marginRight: 8 }]} activeOpacity={0.9} onPress={() => navigateWithAd('SymptomScreen')}>
                        <Icon name="face-man" size={26} color="white" style={{ marginBottom: 5 }} />
                        <Text style={styles.featureTitle}>Cilt Analizi</Text>
                        <Text style={styles.featureDesc}>Hızlı İnceleme</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.featureCard, { backgroundColor: COLORS.blue, flex: 1, marginLeft: 8 }]} activeOpacity={0.9} onPress={() => navigateWithAd('FirstAidScreen')}>
                        <Icon name="shimmer" size={26} color="white" style={{ marginBottom: 5 }} />
                        <Text style={styles.featureTitle}>Cilt Bakımı</Text>
                        <Text style={styles.featureDesc}>Rutin & Tavsiye</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                    <TouchableOpacity style={[styles.featureCard, { backgroundColor: COLORS.purple, flex: 1, marginRight: 8 }]} activeOpacity={0.9} onPress={openPharmaciesOnDuty}>
                        <Icon name="medical-bag" size={26} color="white" style={{ marginBottom: 5 }} />
                        <Text style={styles.featureTitle}>En Yakın Eczaneler</Text>
                        <Text style={styles.featureDesc}>Nöbetçi & Açık</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.featureCard, { backgroundColor: COLORS.dark, flex: 1, marginLeft: 8 }]} activeOpacity={0.9} onPress={openNearestHospitals}>
                        <Icon name="hospital-building" size={26} color="white" style={{ marginBottom: 5 }} />
                        <Text style={styles.featureTitle}>En Yakın Hastaneler</Text>
                        <Text style={styles.featureDesc}>Poliklinik & Acil</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.searchContainer}>
                    <TouchableOpacity onPress={handleManualSearch}>
                        <Icon name="magnify" size={28} color={COLORS.primary} style={{ marginRight: 10 }} />
                    </TouchableOpacity>
                    <TextInput style={styles.searchInput} placeholder="Ürün veya içerik ara (Örn: Retinol)" placeholderTextColor="#94A3B8" value={searchQuery} onChangeText={setSearchQuery} returnKeyType="search" onSubmitEditing={handleManualSearch} />
                </View>

                <View style={styles.sectionRow}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Icon name="history" size={24} color="#334155" style={{ marginRight: 8 }} />
                        <Text style={styles.sectionTitle}>{searchQuery ? 'Sonuçlar' : 'Son Analizlerin'}</Text>
                    </View>
                </View>

                <FlatList
                    data={filteredHistory}
                    keyExtractor={(item, index) => index.toString()}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Result', { data: item })}>
                            <View style={[styles.cardIcon, { backgroundColor: '#F0F9FF' }]}>
                                <Icon name="flask-outline" size={24} color={COLORS.primary} />
                            </View>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>
                                <Text style={styles.cardSubtitle} numberOfLines={1}>{item.active_ingredient}</Text>
                            </View>
                            <Icon name="chevron-right" size={24} color="#E2E8F0" />
                        </TouchableOpacity>
                    )}
                />
            </View>

            <View style={{ alignItems: 'center', backgroundColor: COLORS.bg }}>
                <BannerAd unitId={adUnitIdBanner} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} requestOptions={{ requestNonPersonalizedAdsOnly: true }} />
            </View>

            <TouchableOpacity style={styles.fab} activeOpacity={0.8} onPress={() => navigation.navigate('Camera')}>
                <Icon name="camera-iris" size={28} color="white" />
            </TouchableOpacity>
        </View>
    );
};
