import { Tabs } from 'expo-router'
import { Colors } from '../../assets/Colors'
import Ionicons from '@expo/vector-icons/Ionicons';
const TabLayout = () => {
  return (
    <Tabs screenOptions={{
      headerShown: false, tabBarActiveTintColor: Colors.PRIMARY, tabBarInactiveTintColor: Colors.dark.text,
      tabBarStyle: {
        backgroundColor: Colors.SECONDARY,
        paddingBottom: 14,
        height: 75
      },
      tabBarLabelStyle: { fontSize: 12, fontWeight: "bold" },
    }}>
      <Tabs.Screen name='home' options={{
        title: "Home", tabBarIcon: ({ color }) => (
          <Ionicons name="home-outline" size={24} color={color} />
        ),
      }} />
      <Tabs.Screen name='history' options={{
        title: "History", tabBarIcon: ({ color }) => (
          <Ionicons name="time" size={24} color={color} />
        ),
      }} />
      <Tabs.Screen name='profile' options={{
        title: "Profile", tabBarIcon: ({ color }) => (
          <Ionicons name="person-sharp" size={24} color={color} />
        ),
      }} />

      <Tabs.Screen name='explore' options={{
        title: "explore", tabBarIcon: ({ color }) => (
          <Ionicons name="aperture-sharp" size={24} color={color} />
        ),
      }} />
    </Tabs>


  )
}

export default TabLayout;