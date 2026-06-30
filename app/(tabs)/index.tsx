// app/(tabs)/index.tsx
import { useState } from 'react'; // 1. Inimport ang useState para sa search text
import { View, Text, StyleSheet, FlatList, Pressable, TextInput } from 'react-native'; // 2. Idinagdag ang TextInput
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // Idinagdag para sa search icon

// Updated MOCK_CHATS kasama ang totoong preview ng huling mensahe (last message)
const MOCK_CHATS = [
  { 
    id: '1', 
    name: 'Doc Calvin Placio', 
    message: 'Ayan, mas mabuti para mabilis natin ma-finalize...' 
  },
  { 
    id: '2', 
    name: 'Doc Harrold Chaps', 
    message: 'Sige, i-send mo na lang sa email ko yung draft.' 
  },
  { 
    id: '3', 
    name: 'Doc Oliver', 
    message: 'Naka-leave ako bukas, sa Huwebes na natin ituloy.' 
  },
];

export default function ChatsScreen() {
  // Dito itatabi ang tine-type ng user sa search bar
  const [searchQuery, setSearchQuery] = useState('');

  // Sinasala ang mga chat base sa pangalan ng tao
  const filteredChats = MOCK_CHATS.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Messenger-like Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color="#8e8e93" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#8e8e93"
            value={searchQuery}
            onChangeText={(text) => setSearchQuery(text)} // Binabago ang state kapag nag-type
            clearButtonMode="while-editing" // Para sa iOS (may lalabas na 'X' para pang-clear)
          />
        </View>
      </View>

      <View>
        <Text>
          Message List
        </Text>
      </View>

      {/* FlatList - filteredChats na ang gagamiting data imbes na MOCK_CHATS */}
      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link href={`/chat?name=${encodeURIComponent(item.name)}`} asChild>
            <Pressable style={styles.chatItem}>
              <View style={styles.avatar} />
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.message}>{item.message}</Text>
              </View>
            </Pressable>
          </Link>
        )}
        // Lalabas ito kapag walang nahanap na tugma sa sinearch mo
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No results found for "{searchQuery}"</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },

  // Mga styles para sa Search Bar gaya ng sa Messenger
  searchContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0', // Light gray background tulad ng iOS Messenger
    borderRadius: 20, // Rounded borders
    paddingHorizontal: 12,
    alignItems: 'center',
    height: 40,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },

  // Chat Item Styles
  chatItem: {
    flexDirection: 'row',
    padding: 15,
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#f0f0f0'
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ccc',
    marginRight: 15
  },
  messageContent: {
    flex: 1, // Para hindi lumagpas ang mahabang text sa screen
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  message: {
    color: '#666',
    marginTop: 2,
    fontSize: 14,
  },

  // Empty state styles
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 40
  },
  emptyText: {
    color: '#8e8e93',
    fontSize: 16
  }
});