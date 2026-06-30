// app/chat.tsx
import { useLocalSearchParams, Stack } from 'expo-router';
import { View, Text, StyleSheet, FlatList, TextInput, Pressable } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

// Mga kunwaring usapan/messages
const MOCK_MESSAGES = [
  { id: '1', text: 'Hello Doc! Magtatanong lang po sana ako tungkol sa schedule niyo.', sender: 'user' },
  { id: '2', text: 'Good day! Libre ako mamayang 2:00 PM onwards.', sender: 'doctor' },
  { id: '3', text: 'Sige po Doc, copy po. Meeting tayo mamaya ah.', sender: 'user' },
  { id: '4', text: 'See you later!', sender: 'doctor' },
];

export default function ChatScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [inputText, setInputText] = useState('');

  // Function para kapag nag-send ka ng bagong chat
  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const newMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  return (
    <View style={styles.container}>
      {/* Dynamic Header - Eksaktong Pangalan lang */}
      <Stack.Screen 
        options={{ 
          title: name || 'Chat', 
          headerBackTitle: 'Back',
        }} 
      />

      {/* Listahan ng mga Chat Messages */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        renderItem={({ item }) => {
          const isUser = item.sender === 'user';
          return (
            <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.doctorBubble]}>
              <Text style={[styles.messageText, isUser ? styles.userText : styles.doctorText]}>
                {item.text}
              </Text>
            </View>
          );
        }}
      />

      {/* Input Bar sa pinakailalim (Katulad sa Messenger) */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Aa"
          placeholderTextColor="#8e8e93"
          value={inputText}
          onChangeText={setInputText}
        />
        <Pressable onPress={sendMessage} style={styles.sendButton}>
          <Ionicons name="send" size={22} color="#007aff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  messagesList: {
    padding: 15,
    paddingBottom: 20,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 20,
    marginBottom: 10,
  },
  userBubble: {
    backgroundColor: '#007aff', // Messenger blue para sa iyo
    alignSelf: 'flex-end',
    borderBottomRightRadius: 5,
  },
  doctorBubble: {
    backgroundColor: '#f0f0f0', // Light gray para kay Doc
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 5,
  },
  messageText: {
    fontSize: 16,
  },
  userText: {
    color: '#fff',
  },
  doctorText: {
    color: '#000',
  },
  // Input area styles
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: '#e5e5ea',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    fontSize: 16,
    maxHeight: 100,
  },
  sendButton: {
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});