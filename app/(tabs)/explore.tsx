// app/(tabs)/explore.tsx
import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Sample data ng mga taong online
const ONLINE_PEOPLE = [
  { id: '1', name: 'Doc Calvin Placio', role: 'Cardiologist', activeNow: true },
  { id: '2', name: 'Doc Harrold Chaps', role: 'Pediatrician', activeNow: true },
  { id: '3', name: 'Doc Oliver', role: 'General Physician', activeNow: true },
  { id: '4', name: 'Dr. Maria Santos', role: 'Dermatologist', activeNow: true },
  { id: '5', name: 'Dr. Arnel Mendoza', role: 'Neurologist', activeNow: true },
];

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  // Sinasala ang listahan base sa pangalan o role ng doctor
  const filteredPeople = ONLINE_PEOPLE.filter((person) =>
    person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    person.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Search Bar Container */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color="#8e8e93" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search people or specialization"
            placeholderTextColor="#8e8e93"
            value={searchQuery}
            onChangeText={(text) => setSearchQuery(text)}
            clearButtonMode="while-editing"
          />
        </View>
      </View>

      {/* Header Title para sa Online Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Active Now ({filteredPeople.length})</Text>
      </View>

      {/* Listahan ng mga Tao */}
      <FlatList
        data={filteredPeople}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable style={styles.personRow} onPress={() => { /* Dito ilalagay ang action pag kinlik niyo */ }}>
            {/* Avatar Container na may Green Active Badge */}
            <View style={styles.avatarContainer}>
              <View style={styles.avatar} />
              <View style={styles.activeBadge} />
            </View>

            {/* Impormasyon ng Tao */}
            <View style={styles.infoContainer}>
              <Text style={styles.nameText}>{item.name}</Text>
              <Text style={styles.roleText}>{item.role}</Text>
            </View>

            {/* Chat Icon Shortcut */}
            <Ionicons name="chatbubble-ellipses-outline" size={22} color="#007aff" />
          </Pressable>
        )}
        // Kakantahin ito kapag walang nahanap na pangalan
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No online users found for "{searchQuery}"</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  // Search Bar Styles
  searchContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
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
  // Section Header
  sectionHeader: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8e8e93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // List and Rows
  listContent: {
    paddingHorizontal: 15,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f0f0f0',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#ccc',
  },
  activeBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4cd964', // iOS Green indicator
    borderWidth: 2,
    borderColor: '#fff', // Para may puting outline hiwalay sa avatar
  },
  infoContainer: {
    flex: 1,
  },
  nameText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  roleText: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  // Empty State
  emptyContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    color: '#8e8e93',
    fontSize: 16,
  },
});