import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission, useCodeScanner } from 'react-native-vision-camera';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../styles/styles';

export const CameraScreen = ({ navigation }: any) => {
    const { hasPermission, requestPermission } = useCameraPermission();
    const device = useCameraDevice('back');
    const [scanned, setScanned] = useState(false);
    const camera = useRef<Camera>(null);

    useEffect(() => { if (!hasPermission) requestPermission(); }, [hasPermission]);

    const handleBarcodeScanned = (barcode: string) => {
        if (scanned) return;
        setScanned(true);
        navigation.replace('AIAnalysis', { query: barcode, isBarcode: true, isVision: false });
    };

    const takePhoto = async () => {
        if (camera.current) {
            try {
                const photo = await camera.current.takePhoto();
                navigation.replace('AIAnalysis', { query: photo.path, isBarcode: false, isVision: true });
            } catch (e) { Alert.alert("Hata", "Fotoğraf çekilemedi."); }
        }
    };

    const codeScanner = useCodeScanner({
        codeTypes: ['ean-13', 'qr'],
        onCodeScanned: (codes) => { if (codes[0]?.value) handleBarcodeScanned(codes[0].value); }
    });

    if (!device) return <View style={styles.centerBox}><Text>Kamera Yok</Text></View>;

    return (
        <View style={{ flex: 1, backgroundColor: 'black' }}>
            <Camera
                ref={camera}
                style={StyleSheet.absoluteFill}
                device={device}
                isActive={true}
                photo={true}
                codeScanner={codeScanner}
            />

            <View style={styles.cameraOverlay}>
                <TouchableOpacity style={styles.captureButton} onPress={takePhoto}>
                    <View style={styles.captureButtonInner} />
                </TouchableOpacity>
                <Text style={styles.cameraHint}>Cilt sorununu ortalayıp fotoğraf çekin veya barkod tarayın</Text>
            </View>

            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Icon name="close" size={24} color="white" />
            </TouchableOpacity>
        </View>
    );
};
