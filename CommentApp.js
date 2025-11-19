import React, { useState, useEffect } from 'react';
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
import { addComment, getComments, deleteComment } from './database'; // ✅ DB functions

const CommentApp = ({ onBack, user }) => {
  const topPost = {
    id: '0',
    name: 'Gellan Golosino',
    avatar: require('./assets/gellan.jpeg'),   // ✅ poster avatar
    postImage: require('./assets/sender.jpg'), // ✅ post image
    timestamp: 'Pinned',
    isPost: true,
  };

  const emojis = ['❤️', '😆', '😮', '😢', '😡'];

  const [comments, setComments] = useState([]);
  const [inputText, setInputText] = useState('');
  const [reactions, setReactions] = useState({});

  // ✅ Load comments from DB on mount
  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    const data = await getComments();
    setComments(data);
  };

  const handleAddComment = async () => {
    if (inputText.trim() === '') return;

    await addComment(user.username, inputText.trim()); // ✅ store in DB
    setInputText('');
    fetchComments(); // refresh list
  };

  const handleDeleteComment = async (id) => {
    await deleteComment(id); // ✅ delete from DB
    fetchComments(); // refresh list
  };

  const handleReact = (id, emoji) => {
    setReactions(prev => ({ ...prev, [id]: emoji }));
  };

  const renderItem = ({ item }) => (
    <View style={[styles.commentCard, item.isPost ? styles.postCard : styles.commentBox]}>
      {/* ✅ Show avatar for post or comment */}
      <Image
        source={item.isPost ? item.avatar : require('./assets/user.jpeg')}
        style={styles.avatar}
      />

      <View style={styles.commentContent}>
        <View style={styles.header}>
          <Text style={styles.name}>{item.user || item.name}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>

        {item.isPost && item.postImage ? (
          <Image source={item.postImage} style={styles.postImage} />
        ) : (
          <Text style={styles.text}>{item.text}</Text>
        )}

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

        {/* ✅ Delete button only for current user */}
        {item.user === user.username && !item.isPost && (
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDeleteComment(item.id)}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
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
        {/* 🔙 Back to Home Button */}
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back to Home</Text>
        </TouchableOpacity>

        {renderItem({ item: topPost })}

        <FlatList
          data={comments}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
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
  container: { flex: 1, backgroundColor: '#fff' },
  topAndComments: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 80,
  },
  list: { paddingTop: 5 },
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
  postCard: { backgroundColor: '#D0E8FF' },
  commentBox: { backgroundColor: '#fff', marginLeft: 20 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  commentContent: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { fontWeight: 'bold', color: '#C2185B' },
  timestamp: { fontSize: 12, color: '#999' },
  postImage: {
    width: '100%',
    height: 250,
    borderRadius: 10,
    marginTop: 8,
  },
  text: { marginTop: 4, color: '#222' },
  emojiRow: {
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  emoji: { fontSize: 20, marginRight: 8 },
  reacted: {
    marginLeft: 12,
    fontSize: 12,
    color: '#C2185B',
    fontStyle: 'italic',
  },
  deleteButton: {
    marginTop: 6,
    alignSelf: 'flex-end',
    backgroundColor: '#d81b60',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  deleteText: { color: '#fff', fontWeight: '600' },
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
  buttonText: { color: '#fff', fontWeight: 'bold' },
  backButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#3949ab',
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default CommentApp;
