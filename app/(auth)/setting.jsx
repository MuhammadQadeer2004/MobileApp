import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/FontAwesome5";
import { useRouter } from "expo-router";

export default function MyVenue() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-[#1e1e1e]">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View className="px-9 py-6 border-b border-gray-700">
          <Text className="text-lg font-semibold text-white">Drink time</Text>
          <Text className="text-sm text-gray-400 mt-1">
            Active Plan: 7 DAY TRIAL
          </Text>
        </View>

        {/* Stats Section */}
        <View className="flex-row justify-between px-4 py-6">
          <View className="flex-1 items-center border-r border-gray-300">
            <Text className="text-2xl font-bold text-blue-400">0</Text>
            <Text className="text-gray-300 mt-1">Account</Text>
          </View>
          <View className="flex-1 items-center">
            <Text className="text-2xl font-bold text-blue-400">0</Text>
            <Text className="text-gray-300 mt-1">Events</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View className="mt-2">
          <MenuItem
            icon="star"
            label="My Events"
            onPress={() => router.push("/events")}
          />
          <MenuItem
            icon="user"
            label="My Accounts"
            onPress={() => router.push("../signup")}
          />
          <MenuItem
            icon="bell"
            label="Notifications"
            onPress={() => router.push("/notifications")}
          />
          <MenuItem
            icon="file-alt"
            label="Subscription"
            onPress={() => router.push("/subscription")}
          />
          <MenuItem
            icon="cog"
            label="Settings"
            onPress={() => router.push("../Edit")}
          />
        </View>

        {/* Help Section */}
        <Text className="text-gray-400 text-sm px-4 mt-6">Help</Text>
        <View className="mt-2">
          <MenuItem
            icon="user-friends"
            label="Invite Friends"
            onPress={() => console.log("Invite")}
          />
          
          <MenuItem
          // className="opacity-5"
            icon="share-alt"
            label="Social Media"
            onPress={() => router.push("/social" )}
            //  onPress={() => console.log("Invite")}
          />
        </View>

        {/* Logout */}
        <TouchableOpacity
          className="flex-row items-center px-4 py-4 mt-4"
          onPress={() => console.log("Logout")}
        >
          <Icon name="sign-out-alt" size={18} color="red" />
          <Text className="ml-3 text-base text-red-400">Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({ icon, label, onPress }) {
  return (
    <TouchableOpacity
      className="flex-row items-center px-4 py-4 border-b border-gray-700"
      onPress={onPress}
    >
      <Icon name={icon} size={18} color="#4f83ff" />
      <Text className="ml-3 text-base text-white">{label}</Text>
    </TouchableOpacity>
  );
}

