import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const QuestionCard = ({ index, question, answer, onAnswerChange }) => {
    return (
        <View style={styles.card}>
            <Text style={styles.questionNumber}>Soru {index + 1}</Text>
            <Text style={styles.questionText}>{question}</Text>
            <TextInput
                style={styles.input}
                value={answer}
                onChangeText={onAnswerChange}
                placeholder="Cevabınızı yazın..."
                placeholderTextColor="#555"
                multiline
                textAlignVertical="top"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1A1A1A',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#282828',
        padding: 18,
        marginBottom: 14,
    },
    questionNumber: {
        color: '#5E9EFF',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1,
        textTransform: 'uppercase',
        marginBottom: 6,
    },
    questionText: {
        color: '#E0E0E0',
        fontSize: 15,
        lineHeight: 22,
        marginBottom: 12,
    },
    input: {
        backgroundColor: '#111111',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#2C2C2C',
        color: '#FFFFFF',
        fontSize: 14,
        padding: 12,
        minHeight: 80,
    },
});

export default QuestionCard;
