// EditProfileScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";

export default function EditProfileScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [race, setRace] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");

  return (
    <ScrollView className="flex-1 bg-white p-4">

      <TouchableOpacity>

        <Ionicons name="arrow-back" size={28} color="black" />
      </TouchableOpacity>

      {/* Profile Picture */}
      <View className="items-center my-4">
        <Image
          source={require("../assets/images/qad.jpg")}
          style={{ width: 80, height: 80, borderRadius: 40 }}
        />
      </View>

      {/* Name */}
      <Text className="text-gray-700 mb-1">Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
      />

      {/* Email */}
      <Text className="text-gray-700 mb-1">Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
        keyboardType="email-address"
      />

      {/* Age */}
      <Text className="text-gray-700 mb-1">Age</Text>
      <View className="border border-gray-300 rounded-lg mb-3">
        <Picker
          selectedValue={age}
          onValueChange={setAge}
          // onValueChange={(val) => setAge(val)}
          placeholder="Select Age"
        >
          <Picker.Item label="Select Age" value="" />
          <Picker.Item label="18-20" value="18-20" />
          <Picker.Item label="21-24" value="21-24" />
          <Picker.Item label="25-30" value="25-30" />
        </Picker>
      </View>

      {/* Race */}
      <Text className="text-gray-700 mb-1">Race</Text>
      <View className="border border-gray-300 rounded-lg mb-3">
        <Picker
          selectedValue={race}
          onValueChange={(val) => setRace(val)}
          placeholder="Select Race"
        >
          <Picker.Item label="Select Race" value="" />
          <Picker.Item label="Asian" value="Asian" />
          <Picker.Item label="Black" value="Black" />
          <Picker.Item label="White" value="White" />
          <Picker.Item label="Other" value="Other" />
        </Picker>
      </View>

      {/* State */}
      <Text className="text-gray-700 mb-1">Select State</Text>
      <View className="border border-gray-300 rounded-lg mb-3">
        <Picker selectedValue={state} onValueChange={(val) => setState(val)}>
          <Picker.Item label="Select State" value="" />
          <Picker.Item label="Nevada" value="Nevada" />
          <Picker.Item label="California" value="California" />
          <Picker.Item label="Texas" value="Texas" />
        </Picker>
      </View>

      {/* City */}
      <Text className="text-gray-700 mb-1">Select City</Text>
      <View className="border border-gray-300 rounded-lg mb-3">
        <Picker selectedValue={city} onValueChange={(val) => setCity(val)}>
          <Picker.Item label="Select City" value="" />
          <Picker.Item label="Las Vegas" value="Las Vegas" />
          <Picker.Item label="Los Angeles" value="Los Angeles" />
          <Picker.Item label="Houston" value="Houston" />
        </Picker>
      </View>

      {/* Zip Code */}
      <Text className="text-gray-700 mb-1">Zip Code</Text>
      <TextInput
        value={zip}
        onChangeText={setZip}
        placeholder="Enter zip code"
        className="border border-gray-300 rounded-lg px-3 py-2 mb-5"
        keyboardType="numeric"
      />

      {/* Save Button */}
      <TouchableOpacity className="bg-blue-500 py-3 rounded-xl">
        <Text className="text-center text-white font-semibold text-lg">
          Save
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}


