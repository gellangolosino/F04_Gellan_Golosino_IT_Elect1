import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  SafeAreaView,
} from 'react-native';

const ChatApp = () => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [hasReply, setHasReply] = useState(false);
  const [idCount, setIdCount] = useState(1);

  const sendMessage = () => {
    if (text.trim() === '') return;

    const myMessage = { id: idCount, sender: 'me', content: text };
    const updatedMessages = [...messages, myMessage];
    setMessages(updatedMessages);
    setIdCount(idCount + 1);
    setText('');

    if (!hasReply) {
      const replyMessage = {
        id: idCount + 1,
        sender: 'other',
        content: 'Gwapa ka',
      };
      setMessages([...updatedMessages, replyMessage]);
      setIdCount(idCount + 2);
      setHasReply(true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'android' ? 80 : 0}
      >
        <Text style={styles.title}>Chat App</Text>

        <ScrollView
          style={styles.chatBox}
          contentContainerStyle={{ paddingBottom: 100 }}
          keyboardShouldPersistTaps="handled"
        >
          {messages.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.messageRow,
                msg.sender === 'me' ? styles.myRow : styles.otherRow,
              ]}
            >
              {msg.sender === 'other' && (
                <Image
                  source={require('../assets/receiver.jpg')}
                  style={styles.chathead}
                />
              )}
              <View style={styles.messageBubble}>
                <Text
                  style={msg.sender === 'me' ? styles.myMessage : styles.otherMessage}
                >
                  {msg.content}
                </Text>
              </View>
              {msg.sender === 'me' && (
                <Image
                  source={require('../assets/sender.jpg')}
                  style={styles.chathead}
                />
              )}
            </View>
          ))}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Type a message..."
            placeholderTextColor="#888"
          />
          <Button title="Send" onPress={sendMessage} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'purple',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: 'white',
  },
  chatBox: {
    flex: 1,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  myRow: {
    justifyContent: 'flex-end',
  },
  otherRow: {
    justifyContent: 'flex-start',
  },
  chathead: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginHorizontal: 5,
  },
  messageBubble: {
    maxWidth: '70%',
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#ffffff20',
  },
  myMessage: {
    textAlign: 'right',
    color: 'yellow',
  },
  otherMessage: {
    textAlign: 'left',
    color: 'white',
  },
  inputRow: {
    position: 'absolute',
    bottom: 10,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'purple',
  },
  input: {
    flex: 1,
    borderWidth: 3,
    borderColor: 'black',
    padding: 10,
    marginRight: 8,
    backgroundColor: 'white',
    color: 'black',
  },
});

export default ChatApp;