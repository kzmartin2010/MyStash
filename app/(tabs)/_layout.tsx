import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs 
     screenOptions={{
    tabBarActiveTintColor: '#FFA500', // Orange
    tabBarInactiveTintColor: '#228B22', // Forest Green
    tabBarStyle: {
      backgroundColor: '#F0F0F0', // Light Gray
      borderTopColor: '#E0E0E0',
      height: 60,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: '600',
    },
  }}>
      <Tabs.Screen
  name="index"
  options={{
    title: 'Home',
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="add-circle" size={size} color={color} />
    ),
  }}
/>
<Tabs.Screen
  name="add-entry"
  options={{
    title: 'Add Entry',
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="add-circle" size={size} color={color} />
    ),
  }}
/>
<Tabs.Screen
  name="catalog"
  options={{
    title: 'Catalog',
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="add-circle" size={size} color={color} />
    ),
  }}
/>
<Tabs.Screen
  name="profile"
  options={{
    title: 'Profile',
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="add-circle" size={size} color={color} />
    ),
  }}
/>
<Tabs.Screen
  name="community"
  options={{
    title: 'Community',
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="add-circle" size={size} color={color} />
    ),
  }}
/>
    </Tabs>
  );
}