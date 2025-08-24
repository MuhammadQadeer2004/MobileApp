import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  ScrollView,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/FontAwesome5";

export default function SocialMediaPopup() {
  const [visible, setVisible] = useState(true); // by default popup dikhayega

  const openLink = (url) => {
    Linking.openURL(url).catch((err) =>
      console.error("Failed to open URL:", err)
    );
  };

  const socialLinks = [
    { name: "Facebook", icon: "facebook", color: "#1877F2", url: "https://facebook.com" },
    { name: "Instagram", icon: "instagram", color: "#E1306C", url: "https://instagram.com" },
    { name: "YouTube", icon: "youtube", color: "#FF0000", url: "https://youtube.com" },
    { name: "LinkedIn", icon: "linkedin", color: "#0A66C2", url: "https://linkedin.com" },
    { name: "Tiktok", icon: "music", color: "#000", url: "https://tiktok.com" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#1e1e1e]">
      {/* Popup Modal */}
      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={() => setVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-[#2d2d2d] w-11/12 rounded-2xl p-4">
            {/* Header */}
            <Text className="text-white text-lg font-semibold text-center mb-4">
              Follow Us On
            </Text>

            {/* Social Media Links */}
            <ScrollView>
              {socialLinks.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  className="flex-row items-center bg-[#3a3a3a] px-4 py-3 rounded-lg mb-3"
                  onPress={() => openLink(item.url)}
                >
                  <Icon name={item.icon} size={20} color={item.color} />
                  <Text className="ml-3 text-white text-base">{item.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Close Button */}
            <TouchableOpacity
              className="mt-4 bg-red-500 py-3 rounded-xl"
              onPress={() => setVisible(false)}
            >
              <Text className="text-white text-center font-medium">Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}





// // React import
// import React, { useEffect, useState } from 'react';
// // React Native components
// import { View, Text, TouchableOpacity, Image, Platform, Linking } from 'react-native';
// // SafeArea
// import { SafeAreaView } from 'react-native-safe-area-context';
// // Navigation
// import { useRouter } from 'expo-router';
// // Local Storage
// import AsyncStorage from '@react-native-async-storage/async-storage';
// // App logo
// import logo from "../../assets/images/dinetimelogo.png";
// // icons import
// import Icon from 'react-native-vector-icons/FontAwesome'; 


// export default function Settings() {
//     const router = useRouter();
//     const [userEmail, setUserEmail] = useState(null);
//     const [userName, setUserName] = useState(null);
//     const [userImage, setUserImage] = useState(null);

//     // Logout
//     const handleLogout = async () => {
//         await AsyncStorage.removeItem("userEmail");
//         await AsyncStorage.removeItem("userName");
//         await AsyncStorage.removeItem("userImage");
//         await AsyncStorage.removeItem("isGuest");
//         router.replace("/login.jsx");
//     };

//     // Social media link open
//     const openLink = (url) => {
//         Linking.openURL(url).catch(err => console.error("Failed to open URL", err));
//     };

//     // User data load
//     useEffect(() => {
//         const loadUserData = async () => {
//             const email = await AsyncStorage.getItem("userEmail");
//             const name = await AsyncStorage.getItem("userName");
//             const image = await AsyncStorage.getItem("userImage");

//             if (email) setUserEmail(email);
//             if (name) setUserName(name);
//             if (image) setUserImage(image);
//         };
//         loadUserData();
//     }, []);

//     return (
//         <SafeAreaView
//             style={[
//                 { flex: 1, backgroundColor: "#1e1e1e" }, // overall background
//                 Platform.OS === "android" && {  },
//                 Platform.OS === "ios" && { paddingBottom: 20 },
//             ]}
//         >
//             {/* Top bar */}
//             <View className="flex items-center">
//                 <View className="bg-[#333] w-11/12 rounded-lg shadow-lg justify-between items-center flex flex-row p-2">
//                     <View className="flex flex-row">
//                         <Text
//                             className={`text-base h-10 text-white ${Platform.OS === "ios" ? "pt-[8px]" : "pt-1"} align-middle`}
//                         >
//                             Welcome To
//                         </Text>
//                         <Image resizeMode="cover" className={"w-20 h-12"} source={logo} />
//                     </View>
//                 </View>
//             </View>

//             {/* Profile Info
//             {userEmail ? (
//                 <View className="p-4 flex-row items-center bg-[#2d2d2d]">
//                     <Image
//                         source={{
//                             uri: userImage || "https://i.pravatar.cc/150?img=3"
//                         }}
//                         className="w-16 h-16 rounded-full"
//                     />
//                     <View className="ml-4">
//                         <Text className="text-lg font-semibold text-white">
//                             {userName || "User"}
//                         </Text>
//                         <Text className="text-gray-300">{userEmail}</Text>
//                     </View>
//                 </View>
//             ) : (
//                 <View className="p-4 flex-row items-center bg-[#2d2d2d]">
//                     <Text className="text-gray-300">Not logged in</Text>
//                 </View>
//             )} */}

//             {/* Options */}
//             {/* <View className="mt-6"> */}
//                 {/* Edit Profile */}
//                 {/* <TouchableOpacity
//                     className="px-4 py-3 bg-[#2d2d2d] border-b border-gray-700"
//                     onPress={() => router.push("/home")}
//                 >
//                     <Text className="text-base font-medium text-white">Edit Profile</Text>
//                 </TouchableOpacity> */}

//                 {/* Change Password */}
//                 {/* <TouchableOpacity
//                     className="px-4 py-3 bg-[#2d2d2d] border-b border-gray-700"
//                     onPress={() => router.push("/change-password")}
//                 >
//                     <Text className="text-base font-medium text-white">Change Password</Text>
//                 </TouchableOpacity> */}

//                 {/* Logout */}
//                 {/* {userEmail && (
//                     <TouchableOpacity
//                         className="px-4 py-3 bg-[#2d2d2d] mt-6"
//                         onPress={handleLogout}
//                     >
//                         <Text className="text-base font-medium text-red-400">Logout</Text>
//                     </TouchableOpacity>
//                 )}
//             </View> */}


//             {/* Social Media Links */}
//             <View className="mt-20 p-20">
//                 <Text className="text-lg font-semibold text-white mb-4">Follow Us</Text>

//                 <View className="flex-col gap-3">
//                     <TouchableOpacity
//                         className="bg-red-600 px-4 py-2 rounded-lg flex-row items-center"
//                         onPress={() => openLink("https://www.youtube.com/")}
//                     >
//                         <Icon name="youtube-play" size={20} color="white" />
//                         <Text className="text-white font-medium ml-2">YouTube</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         className="bg-black px-4 py-2 rounded-lg flex-row items-center"
//                         onPress={() => openLink("https://www.tiktok.com/")}
//                     >
//                         <Icon name="music" size={20} color="white" />
//                         <Text className="text-white font-medium ml-2">TikTok</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         className="bg-pink-500 px-4 py-2 rounded-lg flex-row items-center"
//                         onPress={() => openLink("https://www.instagram.com/")}
//                     >
//                         <Icon name="instagram" size={20} color="white" />
//                         <Text className="text-white font-medium ml-2">Instagram</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         className="bg-blue-600 px-4 py-2 rounded-lg flex-row items-center"
//                         onPress={() => openLink("https://www.facebook.com/")}
//                     >
//                         <Icon name="facebook" size={20} color="white" />
//                         <Text className="text-white font-medium ml-2">Facebook</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         className="bg-sky-500 px-4 py-2 rounded-lg flex-row items-center"
//                         onPress={() => openLink("https://www.twitter.com/")}
//                     >
//                         <Icon name="twitter" size={20} color="white" />
//                         <Text className="text-white font-medium ml-2">Twitter</Text>
//                     </TouchableOpacity>
//                 </View>
//             </View>


//         </SafeAreaView>
//     );
// }




