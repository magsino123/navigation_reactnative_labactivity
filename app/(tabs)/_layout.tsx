// app/(tabs)/_layout.tsx
import { Ionicons } from '@expo/vector-icons';
import { Tabs,useRouter } from 'expo-router';

export default function TabsLayout() {

  const router = useRouter();

  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#0084FF' }}>
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Chats',
          tabBarIcon: ({ color, size }) => (
              <Ionicons name="chatbox-ellipses-outline" size={size} color={color} />
          ), 
        }} 
      />
      <Tabs.Screen 
        name="explore" 
        options={{ 
          title: 'People',
          tabBarIcon: ({ color, size }) => (
              <Ionicons name="people-outline" size={size} color={color} />
          ),  
        }} 
      />
      <Tabs.Screen
        name="settings" // Binago para itugma sa file mo para mawala ang warning
        options={{
          title: 'Back to Chats',
          tabBarIcon: ({ color, size }) => (
              <Ionicons name="return-down-back" size={size} color={color} />
          ),
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault(); // Pipigilan nitong magbukas ang mismong settings file
            router.replace('/(tabs)'); // Lalaktaw ito papunta sa main chats folder mo
          },
        }}
      />
      {/* Itatago natin ang Chat Room sa Tab Bar para hindi siya makita sa ilalim */}
      <Tabs.Screen 
        name="chat" 
        options={{ href: null }} 
      />
    </Tabs>
  );
}