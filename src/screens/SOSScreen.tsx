import React, { useState, useEffect } from 'react';
import { View, Text, StatusBar, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../constants/theme';
import { styles } from '../styles/styles';

export const SOSScreen = ({ navigation }: any) => {
    const device = useCameraDevice('back');
    const [torchState, setTorchState] = useState<'on' | 'off'>('off');
    const [screenColor, setScreenColor] = useState('white');
    const [isActive, setIsActive] = useState(true);

    useEffect(() => {
        let interval: any;
        if (isActive) {
            interval = setInterval(() => {
                setScreenColor(prev => prev === 'white' ? COLORS.sos : 'white');
                setTorchState(prev => prev === 'off' ? 'on' : 'off');
            }, 300);
        } else {
            setTorchState('off');
            setScreenColor('white');
        }
        return () => { clearInterval(interval); setTorchState('off'); };
    }, [isActive]);

    return (
        <View style={[styles.container, { backgroundColor: screenColor, justifyContent: 'center', alignItems: 'center' }]}>
            <StatusBar hidden />
            {device && (<View style={{ width: 1, height: 1, overflow: 'hidden' }}><Camera style={StyleSheet.absoluteFill} device={device} isActive={isActive} torch={torchState} /></View>)}
            <View style={{ alignItems: 'center', zIndex: 10 }}>
                <Icon name="alert-decagram" size={100} color={screenColor === 'white' ? COLORS.sos : 'white'} />
                <Text style={{ fontSize: 40, fontWeight: '900', color: screenColor === 'white' ? COLORS.sos : 'white', marginTop: 20 }}>ACİL YARDIM</Text>
                <Text style={{ fontSize: 18, fontWeight: '600', color: screenColor === 'white' ? COLORS.sos : 'white', marginTop: 10, textAlign: 'center' }}>SİNYAL VE FLAŞÖR AKTİF{'\n'}LÜTFEN SAKİN KALIN</Text>
                <TouchableOpacity style={styles.emergencyBigButton} onPress={() => Linking.openURL('tel:112')}><Icon name="phone" size={40} color="white" style={{ marginRight: 15 }} /><Text style={{ fontSize: 40, color: 'white', fontWeight: 'bold' }}>112</Text></TouchableOpacity>
                <TouchableOpacity style={styles.stopSosButton} onPress={() => navigation.goBack()}><Text style={{ color: COLORS.text, fontWeight: 'bold', fontSize: 16 }}>MODU KAPAT</Text></TouchableOpacity>
            </View>
        </View >
    );
};
