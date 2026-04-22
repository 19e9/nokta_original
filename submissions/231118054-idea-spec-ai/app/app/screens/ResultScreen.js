import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const SPEC_FIELDS = [
    { key: 'Problem', label: 'Problem' },
    { key: 'Hedef Kullanıcı', label: 'Hedef Kullanıcı' },
    { key: 'Kapsam', label: 'Kapsam' },
    { key: 'Kısıtlar', label: 'Kısıtlar' },
    { key: 'Önerilen Çözüm', label: 'Önerilen Çözüm' },
    { key: 'Temel Riskler', label: 'Temel Riskler' },
];

const getScoreColor = (score) => {
    if (score >= 75) return '#4CAF50';
    if (score >= 50) return '#FFC107';
    return '#F44336';
};

const ResultScreen = ({ route, navigation }) => {
    const { spec, idea } = route.params;
    const score = typeof spec['Skor'] === 'number' ? spec['Skor'] : parseInt(spec['Skor'], 10) || 0;
    const scoreColor = getScoreColor(score);

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
        >
            {/* Score Banner */}
            <View style={[styles.scoreBanner, { borderColor: scoreColor }]}>
                <View>
                    <Text style={styles.scoreLabel}>SKOR</Text>
                    <Text style={[styles.scoreValue, { color: scoreColor }]}>{score}</Text>
                    <Text style={styles.scoreMax}>/100</Text>
                </View>
                <View style={styles.scoreReason}>
                    <Text style={styles.scoreReasonLabel}>Gerekçe</Text>
                    <Text style={styles.scoreReasonText}>{spec['Skor Gerekçesi']}</Text>
                </View>
            </View>

            {/* Idea */}
            <View style={styles.ideaCard}>
                <Text style={styles.sectionChip}>FİKİR</Text>
                <Text style={styles.ideaText}>{idea}</Text>
            </View>

            {/* Spec Sections */}
            {SPEC_FIELDS.map(({ key, label }) =>
                spec[key] ? (
                    <View key={key} style={styles.card}>
                        <Text style={styles.sectionChip}>{label.toUpperCase()}</Text>
                        <Text style={styles.sectionText}>{spec[key]}</Text>
                    </View>
                ) : null
            )}

            <TouchableOpacity
                style={styles.restartButton}
                onPress={() => navigation.popToTop()}
                activeOpacity={0.8}
            >
                <Text style={styles.restartText}>Yeni Fikir Ekle →</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0D0D0D' },
    content: {
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 56,
    },
    scoreBanner: {
        backgroundColor: '#141414',
        borderRadius: 16,
        borderWidth: 1.5,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 16,
        marginBottom: 14,
    },
    scoreLabel: {
        color: '#666',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1.5,
        marginBottom: 2,
    },
    scoreValue: {
        fontSize: 48,
        fontWeight: '800',
        lineHeight: 52,
    },
    scoreMax: {
        color: '#555',
        fontSize: 13,
        fontWeight: '600',
    },
    scoreReason: {
        flex: 1,
        paddingTop: 4,
    },
    scoreReasonLabel: {
        color: '#666',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1.2,
        marginBottom: 6,
    },
    scoreReasonText: {
        color: '#CCCCCC',
        fontSize: 13,
        lineHeight: 19,
    },
    ideaCard: {
        backgroundColor: '#141414',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#222',
        padding: 18,
        marginBottom: 10,
    },
    card: {
        backgroundColor: '#141414',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#222',
        padding: 18,
        marginBottom: 10,
    },
    sectionChip: {
        color: '#5E9EFF',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1.5,
        marginBottom: 8,
    },
    ideaText: {
        color: '#AAAAAA',
        fontSize: 14,
        lineHeight: 21,
        fontStyle: 'italic',
    },
    sectionText: {
        color: '#E0E0E0',
        fontSize: 14,
        lineHeight: 22,
    },
    restartButton: {
        marginTop: 14,
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: '#5E9EFF',
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
    },
    restartText: {
        color: '#5E9EFF',
        fontSize: 15,
        fontWeight: '700',
    },
});

export default ResultScreen;
