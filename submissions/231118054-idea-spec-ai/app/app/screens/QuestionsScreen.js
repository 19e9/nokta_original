import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import QuestionCard from '../components/QuestionCard';
import { generateSpec } from '../services/aiService';

const QuestionsScreen = ({ route, navigation }) => {
    const { idea, questions } = route.params;
    const [answers, setAnswers] = useState(Array(questions.length).fill(''));
    const [loading, setLoading] = useState(false);

    const updateAnswer = (index, text) => {
        const updated = [...answers];
        updated[index] = text;
        setAnswers(updated);
    };

    const handleGenerate = async () => {
        if (answers.some((a) => !a.trim())) {
            Alert.alert('Eksik Cevap', 'Lütfen tüm soruları yanıtlayın.');
            return;
        }
        setLoading(true);
        try {
            const spec = await generateSpec(idea, answers);
            navigation.navigate('Result', { spec, idea });
        } catch (error) {
            Alert.alert('Hata', 'Spesifikasyon oluşturulurken bir hata oluştu.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.headerRow}>
                    <View>
                        <Text style={styles.screenLabel}>SORULAR</Text>
                        <Text style={styles.ideaPreview} numberOfLines={2}>
                            {idea}
                        </Text>
                    </View>
                </View>

                {questions.map((q, i) => (
                    <QuestionCard
                        key={i}
                        index={i}
                        question={q}
                        answer={answers[i]}
                        onAnswerChange={(text) => updateAnswer(i, text)}
                    />
                ))}

                <TouchableOpacity
                    style={[styles.button, loading && styles.buttonDisabled]}
                    onPress={handleGenerate}
                    disabled={loading}
                    activeOpacity={0.8}
                >
                    {loading ? (
                        <ActivityIndicator color="#000" />
                    ) : (
                        <Text style={styles.buttonText}>Spesifikasyon Oluştur →</Text>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    flex: { flex: 1, backgroundColor: '#0D0D0D' },
    container: { flex: 1, backgroundColor: '#0D0D0D' },
    content: {
        paddingHorizontal: 24,
        paddingTop: 32,
        paddingBottom: 48,
    },
    headerRow: {
        marginBottom: 28,
    },
    screenLabel: {
        color: '#5E9EFF',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1.5,
        marginBottom: 6,
    },
    ideaPreview: {
        color: '#AAAAAA',
        fontSize: 14,
        lineHeight: 20,
    },
    button: {
        backgroundColor: '#5E9EFF',
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 8,
        minHeight: 56,
    },
    buttonDisabled: { opacity: 0.6 },
    buttonText: {
        color: '#000',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
});

export default QuestionsScreen;
