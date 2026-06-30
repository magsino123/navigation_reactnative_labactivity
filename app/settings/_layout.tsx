// app/settings/_layout.tsx
import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SettingTabsLayout() {
  const router = useRouter();

  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#0084FF' }}>
      
      
      <Tabs.Screen
        name="app_settings" // Binago para itugma sa file mo para mawala ang warning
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


    </Tabs>
  );
}