import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg },
    headerContainer: { backgroundColor: COLORS.primary, padding: 25, paddingTop: 67, paddingBottom: 60, borderBottomLeftRadius: 70, borderBottomRightRadius: 0, elevation: 5 },
    headerTitle: { fontSize: 28, fontWeight: '800', color: 'white' },
    headerSubtitle: { fontSize: 14, color: '#D1FAE5', marginTop: 5 },
    contentContainer: { flex: 1, paddingHorizontal: 20, paddingTop: 25 },

    featureCard: {
        borderRadius: 16,
        padding: 12,
        justifyContent: 'center',
        alignItems: 'flex-start',
        elevation: 4,
        height: 85
    },
    featureTitle: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    featureDesc: { color: 'white', fontSize: 11, opacity: 0.9 },

    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 25,
        paddingHorizontal: 20,
        height: 60,
        elevation: 10,
        shadowColor: '#cbd5e1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        marginBottom: 20,
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#F8FAFC'
    },
    searchInput: { flex: 1, fontSize: 16, color: COLORS.text, fontWeight: '500' },

    sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, paddingHorizontal: 5 },
    sectionTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A', letterSpacing: 0.5 },

    clearText: { color: COLORS.danger, fontSize: 12, fontWeight: '700', backgroundColor: '#FEF2F2', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, overflow: 'hidden' },

    card: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 18, borderRadius: 20, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, borderWidth: 1, borderColor: '#F1F5F9' },
    cardIcon: { width: 45, height: 45, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    cardTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
    cardSubtitle: { fontSize: 13, color: COLORS.subtext, marginTop: 2 },

    emptyContainer: { alignItems: 'center', marginTop: 50 },
    emptyText: { fontSize: 18, fontWeight: '600', color: COLORS.text, marginTop: 10 },
    fab: { position: 'absolute', bottom: 90, right: 30, width: 65, height: 65, borderRadius: 32.5, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', elevation: 8 },
    centerBox: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.bg },
    loaderCircle: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
    loaderText: { fontSize: 18, fontWeight: '600', color: COLORS.dark },
    backButton: { position: 'absolute', top: 50, right: 20, padding: 10, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center', padding: 20 },
    modalContent: { backgroundColor: 'white', borderRadius: 20, padding: 25, width: '100%', alignItems: 'center' },
    modalTitle: { fontSize: 22, fontWeight: '900', color: COLORS.danger, marginBottom: 15 },
    modalText: { fontSize: 15, color: COLORS.text, lineHeight: 22, textAlign: 'center', marginBottom: 20 },
    acceptButton: { backgroundColor: COLORS.primary, paddingVertical: 15, paddingHorizontal: 20, borderRadius: 12, width: '100%', alignItems: 'center' },
    acceptButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    brandTag: { color: '#A7F3D0', fontWeight: '700', fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' },
    resultTitle: { color: 'white', fontSize: 28, fontWeight: '800', marginTop: 5 },
    resultSubtitle: { color: '#D1FAE5', fontSize: 16, marginTop: 5 },
    resultContent: { flex: 1, backgroundColor: COLORS.bg, marginTop: -46, borderTopLeftRadius: 0, borderTopRightRadius: 50, padding: 25 },
    symptomInput: { backgroundColor: 'white', borderRadius: 15, padding: 15, fontSize: 16, color: COLORS.text, height: 120, textAlignVertical: 'top', borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 20 },
    analyzeButton: { borderRadius: 15, height: 55, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', elevation: 5 },
    quickChip: { backgroundColor: '#FEE2E2', paddingHorizontal: 15, paddingVertical: 10, borderRadius: 20, marginRight: 10, marginBottom: 10, borderWidth: 1, borderColor: '#FECACA' },
    emergencyCallBtn: { flexDirection: 'row', backgroundColor: 'white', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, alignItems: 'center' },
    resultHeaderBox: { alignItems: 'center', marginBottom: 20 },
    emergencyTitle: { fontSize: 24, fontWeight: '800', color: COLORS.text, marginTop: 10, textAlign: 'center' },
    criticalBox: { backgroundColor: COLORS.red, padding: 15, borderRadius: 12, marginBottom: 20 },
    stepTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginBottom: 15 },
    stepRow: { flexDirection: 'row', marginBottom: 15 },
    stepNumber: { width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.red, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    stepText: { flex: 1, fontSize: 16, color: COLORS.text, lineHeight: 22 },
    dontDoBox: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: '#FEF2F2', padding: 15, borderRadius: 12, marginTop: 10, alignItems: 'center', borderWidth: 1, borderColor: '#FECACA' },
    resultHeader: { padding: 15, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center' },
    urgencyText: { fontSize: 16, fontWeight: '800' },
    retryButton: { alignItems: 'center', padding: 15, marginTop: 10 },
    detailCard: { backgroundColor: 'white', padding: 20, borderRadius: 16, marginBottom: 15, elevation: 1 },
    detailTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
    detailText: { fontSize: 15, color: '#475569', lineHeight: 22 },
    riskContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 23, },
    riskBox: { width: '31%', padding: 10, borderRadius: 16, alignItems: 'center', justifyContent: 'flex-start', flexDirection: 'column', height: 110, elevation: 2 },
    riskLabel: { fontSize: 10, color: COLORS.subtext, marginBottom: 2, fontWeight: '600', textTransform: 'uppercase' },
    riskText: { fontSize: 12, fontWeight: '800', textAlign: 'center', lineHeight: 16 },
    disclaimerContainer: { padding: 20, marginTop: 10, borderTopWidth: 1, borderTopColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center', opacity: 0.8 },
    disclaimerText: { fontSize: 11, color: '#64748B', textAlign: 'center', lineHeight: 16, fontStyle: 'italic' },
    label: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 10 },
    sosButtonHeader: { backgroundColor: COLORS.red, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: 'white', elevation: 5 },
    sosTextHeader: { color: 'white', fontWeight: '900', fontSize: 14, letterSpacing: 1 },
    emergencyBigButton: { backgroundColor: COLORS.red, width: 250, height: 100, borderRadius: 20, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', elevation: 10, marginTop: 40, marginBottom: 20, borderWidth: 4, borderColor: 'white' },
    stopSosButton: { backgroundColor: 'white', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 50, elevation: 5 },

    splashContainer: {
        flex: 1,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center'
    },
    splashIconBox: {
        width: 150,
        height: 150,
        backgroundColor: 'white',
        borderRadius: 75,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
        elevation: 20,
        shadowColor: 'black',
        shadowOpacity: 0.3,
        shadowRadius: 10
    },
    splashTitle: {
        fontSize: 40,
        fontWeight: '900',
        color: 'white',
        letterSpacing: 1
    },
    splashSubtitle: {
        fontSize: 14,
        color: '#D1FAE5',
        marginTop: 10,
        fontWeight: '500'
    },
    splashFooter: {
        position: 'absolute',
        bottom: 50,
        alignItems: 'center'
    },

    cameraOverlay: {
        position: 'absolute',
        bottom: 50,
        width: '100%',
        alignItems: 'center'
    },
    captureButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: 'white'
    },
    captureButtonInner: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'white'
    },
    cameraHint: {
        color: 'white',
        fontSize: 14,
        fontWeight: '600',
        marginTop: 20,
        textAlign: 'center',
        paddingHorizontal: 40,
        textShadowColor: 'black',
        textShadowRadius: 10
    }
});
