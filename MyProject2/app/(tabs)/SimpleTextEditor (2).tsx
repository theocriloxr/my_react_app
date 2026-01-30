
import React, { useState } from 'react';
import { Button, StyleSheet, TextInput } from 'react-native';
import { ThemedView } from '../../components/themed-view';
import { ThemedText } from '../../components/themed-text';

const SimpleTextEditor = () => {
  const [text, setText] = useState('');
  const [savedText, setSavedText] = useState('');

  const saveText = () => setSavedText(text);
  const clearText = () => {
    setText('');
    setSavedText('');
  };

  return (
    <ThemedView style={styles.container}>
      <TextInput
        style={styles.input}
        multiline
        value={text}
        onChangeText={setText}
        placeholder="Type your text here..."
        placeholderTextColor="#888"
      />
      <ThemedView style={styles.buttons}>
        <Button title="Save" onPress={saveText} />
        <Button title="Clear" onPress={clearText} />
      </ThemedView>
      <ThemedText type="defaultSemiBold" style={styles.resultText}>
        Saved Text: {savedText}
      </ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    marginHorizontal: 20,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    marginBottom: 24,
  },
  input: {
    height: 80,
    borderColor: '#444',
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 17,
    marginBottom: 18,
    backgroundColor: 'rgba(255,255,255,0.07)',
    color: undefined, // will inherit from theme
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
    gap: 10,
  },
  resultText: {
    fontSize: 21,
    fontWeight: 'bold',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    textAlign: 'center',
  },
});

export default SimpleTextEditor;
