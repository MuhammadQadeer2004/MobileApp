// EditProfileScreen.js ,;//ya code bagar Draganddrop ky code ha 
import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
// import { Picker } from "@react-native-picker/picker";

export default function EditProfileScreen() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [race, setRace] = useState("");
    const [state, setState] = useState("");
    const [city, setCity] = useState("");
    const [zip, setZip] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <ScrollView className="flex-1 bg-white p-4">
            <View className="flex-1 items-center justify-center bg-white">
                {/* Button to toggle login */}
                <TouchableOpacity
                    className="bg-blue-500 px-5 py-2 rounded-lg mb-5"
                    onPress={() => setIsLoggedIn(!isLoggedIn)}
                >
                    <Text className="text-white font-semibold">
                        {isLoggedIn ? "Logout" : "Login"}
                    </Text>
                </TouchableOpacity>

                {/* Show Image only if logged in */}
                {isLoggedIn && (
                    <View className="items-center my-4">
                        <Image
                            source={require("../assets/images/qad.jpg")}
                            style={{ width: 80, height: 80, borderRadius: 40 }}
                        />
                    </View>
                )}
            </View>
            {/* Profile Picture */}
            {/* <View className="items-center my-4">
                <Image
                    source={require("../assets/images/qad.jpg")}
                    style={{ width: 80, height: 80, borderRadius: 40 }}
                />
            </View> */}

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
            <TextInput
                value={age}
                onChangeText={setAge}
                placeholder="Enter your age"
                className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
            // keyboardType="numeric"
            />

            {/* <Text className="text-gray-700 mb-1">Age</Text>
            <View className="border border-gray-300 rounded-lg mb-3">
                <Picker
                    value={age}
                    onChangeText={setAge}
                    placeholder="Enter your age"
                    className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
                    keyboardType="numeric"
                >
                    <Picker.Item label="Select Age" value="" />
                    <Picker.Item label="18-20" value="18-20" />
                    <Picker.Item label="21-24" value="21-24" />
                    <Picker.Item label="25-30" value="25-30" />
                </Picker>
            </View> */}

            {/* Race */}
            <Text className="text-gray-700 mb-1">Race</Text>
            <TextInput
                value={race}
                onChangeText={setRace}
                placeholder="Enter your race"
                className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
            />

            {/* State */}
            <Text className="text-gray-700 mb-1">State</Text>
            <TextInput
                value={state}
                onChangeText={setState}
                placeholder="Enter your state"
                className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
            />

            {/* City */}
            <Text className="text-gray-700 mb-1">City</Text>
            <TextInput
                value={city}
                onChangeText={setCity}
                placeholder="Enter your city"
                className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
            />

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
