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
import InputBox from '../components/InputBox';
import { generateQuestions } from '../services/aiService';

const HomeScreen = ({ navigation }) => {
    const [idea, setIdea] = useState('');
    const [loading, setLoading] = useState(false);

    const handleStart = async () => {
        const trimmed = idea.trim();
        if (!trimmed) {
            Alert.alert('Hata', 'Lütfen bir fikir girin.');
            return;
        }
        setLoading(true);
        try {
            const questions = await generateQuestions(trimmed);
            navigation.navigate('Questions', { idea: trimmed, questions });
        } catch (error) {
            Alert.alert('Hata', 'Sorular oluşturulurken bir hata oluştu. API anahtarınızı kontrol edin.');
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
                <View style={styles.header}>
                    <Text style={styles.logo}>◉ nokta</Text>
                    <Text style={styles.tagline}>Fikirden spesifikasyona.</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.label}>Fikrin nedir?</Text>
                    <InputBox
                        value={idea}
                        onChangeText={setIdea}
                        placeholder="Fikrini yaz..."
                        style={styles.inputOverride}
                    />
                </View>

                <TouchableOpacity
                    style={[styles.button, loading && styles.buttonDisabled]}
                    onPress={handleStart}
                    disabled={loading}
                    activeOpacity={0.8}
                >
                    {loading ? (
                        <ActivityIndicator color="#000" />
                    ) : (
                        <Text style={styles.buttonText}>Başla →</Text>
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
        paddingTop: 72,
        paddingBottom: 48,
    },
    header: { marginBottom: 40 },
    logo: {
        color: '#5E9EFF',
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: -0.5,
        marginBottom: 6,
    },
    tagline: {
        color: '#555',
        fontSize: 15,
        letterSpacing: 0.2,
    },
    card: {
        backgroundColor: '#141414',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#222',
        padding: 20,
        marginBottom: 20,
    },
    label: {
        color: '#888',
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 1,
        textTransform: 'uppercase',
        marginBottom: 12,
    },
    inputOverride: { minHeight: 160 },
    button: {
        backgroundColor: '#5E9EFF',
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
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

export default HomeScreen;
