import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Image,
} from 'react-native';

const CommentApp = () => {
  // 🖼️ The top pinned post (image post instead of verse)
  const topPost = {
    id: '0',
    name: 'Gellan Golosino',
    avatar: require('../assets/gellan.jpeg'),
    postImage: require('../assets/sender.jpg'), // <-- Added: The image post
    timestamp: 'Pinned',
    isPost: true,
  };

  const emojis = ['❤️', '😆', '😮', '😢', '😡'];

  const girls = [
    { name: 'Sheene', avatar: require('../assets/user.jpeg') },
    { name: 'Jane', avatar: require('../assets/user.jpeg') },
    { name: 'Mia', avatar: require('../assets/user.jpeg') },
    { name: 'Shane', avatar: require('../assets/user.jpeg') },
  ];

  const [comments, setComments] = useState([]);
  const [inputText, setInputText] = useState('');
  const [reactions, setReactions] = useState({});

  const handleAddComment = () => {
    if (inputText.trim() === '') return;

    const randomGirl = girls[Math.floor(Math.random() * girls.length)];

    const newComment = {
      id: Date.now().toString(),
      name: randomGirl.name,
      avatar: randomGirl.avatar,
      text: inputText.trim(),
      timestamp: 'Just now',
      isPost: false,
    };

    setComments(prev => [newComment, ...prev]);
    setInputText('');
  };

  const handleReact = (id, emoji) => {
    setReactions(prev => ({ ...prev, [id]: emoji }));
  };

  const renderItem = ({ item }) => (
    <View style={[styles.commentCard, item.isPost ? styles.postCard : styles.commentBox]}>
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.commentContent}>
        <View style={styles.header}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>

        {/* 🖼️ If this is a post, show the image instead of verse/text */}
        {item.isPost && item.postImage ? (
          <Image source={item.postImage} style={styles.postImage} />
        ) : (
          <Text style={styles.text}>{item.text}</Text>
        )}

        {/* Reactions for comments only */}
        {!item.isPost && (
          <View style={styles.emojiRow}>
            {emojis.map((emoji, index) => (
              <TouchableOpacity key={index} onPress={() => handleReact(item.id, emoji)}>
                <Text style={styles.emoji}>{emoji}</Text>
              </TouchableOpacity>
            ))}
            {reactions[item.id] && (
              <Text style={styles.reacted}>You reacted: {reactions[item.id]}</Text>
            )}
          </View>
        )}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <View style={styles.topAndComments}>
        {renderItem({ item: topPost })}

        <FlatList
          data={comments}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          inverted
        />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a comment..."
          placeholderTextColor="#aaa"
        />
        <TouchableOpacity style={styles.button} onPress={handleAddComment}>
          <Text style={styles.buttonText}>COMMENT</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topAndComments: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 80,
  },
  list: {
    paddingTop: 5,
  },
  commentCard: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postCard: {
    backgroundColor: '#D0E8FF',
  },
  commentBox: {
    backgroundColor: '#fff',
    marginLeft: 20,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    fontWeight: 'bold',
    color: '#C2185B',
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  postImage: {
    width: '100%',
    height: 250,
    borderRadius: 10,
    marginTop: 8,
  },
  text: {
    marginTop: 4,
    color: '#222',
  },
  emojiRow: {
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  emoji: {
    fontSize: 20,
    marginRight: 8,
  },
  reacted: {
    marginLeft: 12,
    fontSize: 12,
    color: '#C2185B',
    fontStyle: 'italic',
  },
  inputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    color: '#000',
  },
  button: {
    backgroundColor: '#C2185B',
    borderRadius: 25,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default CommentApp;
