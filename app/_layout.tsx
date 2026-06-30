// app/_layout.tsx
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { DrawerItemList } from '@react-navigation/drawer';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer drawerContent={(props) => (
        <SafeAreaView style={styles.container}>
          <View style={styles.headerContainer}>
            <Text style={styles.mainDrawerTitle}>Drawer Menus</Text>
          </View>
          
          <View style={styles.menuItemsContainer}>
            <DrawerItemList {...props} />
          </View>
        </SafeAreaView>
      )}
      screenOptions={{
        drawerActiveTintColor: '#6200ee',
        drawerActiveBackgroundColor: '#f0e6ff',
        drawerInactiveTintColor: '#333333',
        drawerLabelStyle: {
          fontWeight: '600',
          fontSize: 15,
          marginLeft: -10,
        },
        drawerItemStyle: {
          borderRadius: 8,
          marginVertical: 4,
          marginHorizontal: 8,
        },
        headerStyle: { backgroundColor: '#6200ee' },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },
        headerTitle: "Stack Navigation",
        headerTitleAlign: 'center',
      }}>
        {/* 1. Hahawakan nito ang ating Bottom Tabs */}
        <Drawer.Screen 
          name="(tabs)" 
          options={{ 
            drawerLabel: 'Home',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }} 
        />

        {/* 2. Settings Screen */}
        <Drawer.Screen
          name="settings"
          options={{
            drawerLabel: 'Settings',
            headerTitle: 'Account Settings',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="settings-outline" size={size} color={color} />
            ),
          }}
        />

        {/* 3. DITO ANG SIKRETO: Idagdag ang chat screen pero itago sa listahan ng Drawer */}
        <Drawer.Screen
          name="chat"
          options={{
            drawerItemStyle: { display: 'none' }, // Itatago nito ang 'chat' sa slide menu ng drawer
            headerShown: true,                     // Ipapakita ang header bar
            headerLeft: undefined,                // Buburahin ang hamburger icon para mapilitan ang 'Back Arrow' na lumabas
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headerContainer: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    justifyContent: 'center',
  },
  mainDrawerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333333',
    letterSpacing: 0.5,
  },
  menuItemsContainer: {
    flex: 1,
    paddingTop: 12,
  },
});