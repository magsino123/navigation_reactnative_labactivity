// app/settings.tsx
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable } from 'react-native';

// Sample data para sa mga settings options
const SETTING_SECTIONS = [
  {
    title: 'Profile',
    items: [
      { id: '1', label: 'Active Status', value: 'On', color: '#44BEC7' },
      { id: '2', label: 'Username', value: 'm.me/johndoe', color: '#0084FF' },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { id: '3', label: 'Notifications & Sounds', value: 'On', color: '#FF3B30' },
      { id: '4', label: 'Dark Mode', value: 'System', color: '#1C1C1E' },
      { id: '5', label: 'Data Saver', value: 'Off', color: '#4CD964' },
    ],
  },
  {
    title: 'Account & Legal',
    items: [
      { id: '6', label: 'Account Settings', value: '', color: '#8E8E93' },
      { id: '7', label: 'Report Technical Problem', value: '', color: '#FF9500' },
      { id: '8', label: 'Legal & Policies', value: '', color: '#8E8E93' },
    ],
  },
];

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* 1. Header Profile Section */}
      <View style={styles.profileSection}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>JM</Text>
        </View>
        <Text style={styles.userName}>Jason Magsino</Text>
        <Text style={styles.userSub}>Edit Profile</Text>
      </View>

      {/* 2. Settings Menu List */}
      {SETTING_SECTIONS.map((section) => (
        <View key={section.title} style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          
          <View style={styles.card}>
            {section.items.map((item, index) => (
              <Pressable 
                key={item.id} 
                style={({ pressed }) => [
                  styles.itemRow,
                  pressed && { backgroundColor: '#f0f0f0' },
                  index === section.items.length - 1 && { borderBottomWidth: 0 } // Alisin ang line sa huling item
                ]}
              >
                <View style={styles.leftSide}>
                  {/* Bilog na icon placeholder (Parang sa FB) */}
                  <View style={[styles.iconCircle, { backgroundColor: item.color }]} />
                  <Text style={styles.itemLabel}>{item.label}</Text>
                </View>
                
                <View style={styles.rightSide}>
                  {item.value ? <Text style={styles.itemValue}>{item.value}</Text> : null}
                  <Text style={styles.arrow}>›</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      ))}

      {/* 3. Footer version */}
      <Text style={styles.footerText}>Messenger Clone v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f6f8'
    },

    // Profile Header Styles
    profileSection: {
        alignItems: 'center',
        paddingVertical: 25,
        backgroundColor: '#fff',
        marginBottom: 10
    },
    avatarPlaceholder: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#0084FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10
    },
    avatarText: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold'
    },
    userName: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1c1e21'
    },
    userSub: {
        fontSize: 14,
        color: '#65676b',
        marginTop: 4
    },

    // Sections Styles
    sectionContainer: {
        marginTop: 15,
        paddingHorizontal: 16
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#65676b',
        textTransform: 'uppercase',
        marginBottom: 8,
        marginLeft: 4
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        overflow: 'hidden',
        borderWidth: 0.5,
        borderColor: '#e4e6eb'
    },

    // Row Item Styles
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 14,
        borderBottomWidth: 0.5,
        borderBottomColor: '#e4e6eb'
    },
    leftSide: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    iconCircle: {
        width: 28,
        height: 28,
        borderRadius: 14,
        marginRight: 12
    },
    itemLabel: {
        fontSize: 16,
        color: '#050505',
        fontWeight: '500'
    },
    rightSide: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    itemValue: {
        fontSize: 15,
        color: '#8a8d91',
        marginRight: 8
    },
    arrow: {
        fontSize: 22,
        color: '#bcc0c4',
        marginTop: -2
    },

    footerText: {
        textAlign: 'center',
        color: '#8a8d91',
        fontSize: 12,
        marginVertical: 30
    }
});