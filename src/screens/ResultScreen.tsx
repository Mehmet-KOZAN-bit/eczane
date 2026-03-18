import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../constants/theme';
import { styles } from '../styles/styles';
import { RiskItem, DetailCard, DisclaimerFooter } from '../components/Common';

export const ResultScreen = ({ route, navigation }: any) => {
    const { data } = route.params;
    return (
        <View style={styles.container}>
            <View style={[styles.headerContainer, { height: 'auto' }]}>
                <TouchableOpacity onPress={() => navigation.navigate('Home')}><Icon name="arrow-left" size={24} color="white" /></TouchableOpacity>
                <View style={{ marginTop: 20 }}><Text style={styles.brandTag}>{data.brand}</Text><Text style={styles.resultTitle}>{data.name}</Text><Text style={styles.resultSubtitle}>{data.active_ingredient}</Text></View>
            </View>
            <ScrollView style={styles.resultContent}>
                <View style={styles.riskContainer}>
                    <RiskItem icon="human-pregnant" label="Hamilelik" status={data.risks?.pregnant} />
                    <RiskItem icon="glass-wine" label="Alkol" status={data.risks?.alcohol} />
                    <RiskItem icon="car" label="Sürüş" status={data.risks?.driving} />
                </View>
                <DetailCard title="Nedir?" iconName="information-outline" content={data.description} />
                <DetailCard title="Nasıl Kullanılır / Uygulanır?" iconName="clock-time-four-outline" content={data.usage} />
                <DetailCard title="Dikkat Edilmesi Gerekenler" iconName="alert-circle-outline" content={data.side_effects} isWarning />
                <DisclaimerFooter />
                <View style={{ height: 50 }} />
            </ScrollView>
        </View>
    );
};
