import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{title:'Techcrush', tabBarStyle:{borderRadius:50,  backgroundColor:'yellow', position:'absolute'}}}>
      <Tabs.Screen
        options={{
          headerShown: false,
          title: "Dashboard",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={'#191ce7ed'}
            />
          ),
        }}
        name="home"
      ></Tabs.Screen>
      <Tabs.Screen
        options={{
          headerShown: false,
          title: "Profile",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={size}
              color={'#e71919ed'}
            />
          ),
        }}
        name="profile"
      ></Tabs.Screen>
      <Tabs.Screen
        options={{
          headerShown: false,
          title: "Settings",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={size}
              color={'#1fe50dda'}
            />
          ),
        }}
        name="settings"
      ></Tabs.Screen>
    </Tabs>
  );
}