import React from 'react';
import { StyleSheet, TextInput } from 'react-native';

const InputBox = ({ value, onChangeText, placeholder, style, ...rest }) => {
    return (
        <TextInput
            style={[styles.input, style]}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#555"
            multiline
            textAlignVertical="top"
            {...rest}
        />
    );
};

const styles = StyleSheet.create({
    input: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#2A2A2A',
        color: '#FFFFFF',
        fontSize: 16,
        padding: 16,
        minHeight: 120,
    },
});

export default InputBox;
