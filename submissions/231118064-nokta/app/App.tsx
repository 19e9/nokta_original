import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [noteText, setNoteText] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);

  // API Anahtarı girilmediği durumda gösterilecek varsayılan deneme verileri
  const mockAIResponse = [
    { title: "Çalışma Kartları", description: "Bu notları sınav için küçük bilgi kartlarına dönüştürün." },
    { title: "Zihin Haritası", description: "Ana kavramları alarak görsel bir harita tasarlayın." },
    { title: "Özet Blog Yazısı", description: "Bu dağınık metinleri kolay okunabilen bir blog yazısına çevirin." }
  ];

  const generateIdeas = async () => {
    if (!noteText.trim()) return;

    setLoading(true);
    setIdeas([]);

    try {
      if (!apiKey.trim()) {
        // Ağ gecikmesi simülasyonu
        setTimeout(() => {
          setIdeas(mockAIResponse);
          setLoading(false);
        }, 1500);
        return;
      }

      // Gerçek OpenAI İstek Atma
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey.trim()}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { 
              role: 'system', 
              content: 'Sen bir asistansın. Kullanıcı sana ham, dağınık notlar verecek. Bu notları analiz ederek 3 adet eyleme geçirilebilir yazılım projesi fikri ya da pratik kullanım senaryosu çıkar. Lütfen yanıtını SADECE "title" (başlık) ve "description" (açıklama) anahtarlarına sahip nesnelerden oluşan geçerli bir JSON formatında (array olarak) ve TÜRKÇE olarak döndür.' 
            },
            {
              role: 'user',
              content: noteText
            }
          ],
          temperature: 0.7
        })
      });

      if (!res.ok) {
        throw new Error('API İsteği Başarısız Oldu. Lütfen API anahtarınızı kontrol edin.');
      }

      const data = await res.json();
      const content = data.choices[0].message.content;
      
      try {
        const parsedIdeas = JSON.parse(content);
        setIdeas(parsedIdeas);
      } catch (e) {
        // JSON formatı düzgün gelmezse verilecek varsayılan yanıt
        setIdeas([{ title: "Ham Yapay Zeka Yanıtı", description: content }]);
      }

    } catch (error) {
      console.error(error);
      alert(error.message || "Bir şeyler ters gitti.");
    } finally {
      if (apiKey.trim()) {
        setLoading(false);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.headerTitle}>Fikir Üretici</Text>
          <Text style={styles.subtitle}>Proje fikirleri almak için notlarınızı buraya yapıştırın!</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>OpenAI API Anahtarı (İsteğe Bağlı)</Text>
            <TextInput
              style={styles.input}
              placeholder="sk-..."
              secureTextEntry
              value={apiKey}
              onChangeText={setApiKey}
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Text style={styles.label}>Notlarınız</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Ham notlarınızı buraya yapıştırın..."
              value={noteText}
              onChangeText={setNoteText}
              multiline
              textAlignVertical="top"
            />

            <TouchableOpacity 
              style={styles.button} 
              onPress={generateIdeas}
              disabled={loading || !noteText.trim()}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Fikir Üret</Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.outputContainer}>
            <Text style={styles.outputLabel}>Üretilen Fikirler</Text>

            {ideas.length === 0 && !loading && (
              <Text style={styles.emptyText}>Henüz bir fikir yok. Notlarınızı yapıştırın ve butona tıklayın!</Text>
            )}

            {ideas.map((idea, index) => (
              <View key={index} style={styles.card}>
                <Text style={styles.cardTitle}>{idea.title}</Text>
                <Text style={styles.cardDesc}>{idea.description}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495E',
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#F7F9FC',
    borderWidth: 1,
    borderColor: '#E4E9F2',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#2C3E50',
  },
  textArea: {
    height: 120,
  },
  button: {
    backgroundColor: '#3498DB',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  outputContainer: {
    marginTop: 10,
  },
  outputLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 15,
    color: '#95A5A6',
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#2ECC71',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
  }
});
