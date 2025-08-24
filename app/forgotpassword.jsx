import { useRouter } from "expo-router";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleResetPassword = () => {
    if (!email.includes("@")) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    // Simulated reset process
    Alert.alert(
      "Reset Link Sent",
      `A password reset link has been sent to ${email}`,
      [{ text: "OK", onPress: () => router.push("/") }]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b] px-6 justify-center">
      <View className="space-y-6">
        <Text className="text-white text-3xl font-bold text-center">
          Forgot Password
        </Text>

        <Text className="text-white text-sm text-center">
          Enter your email and we’ll send you instructions to reset your password.
        </Text>

        <TextInput
          placeholder="Enter your email"
          placeholderTextColor="#ccc"
          className="border border-[#f49b33] p-3 rounded-md text-white"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity
          onPress={handleResetPassword}
          className="bg-[#f49b33] py-3 rounded-md"
        >
          <Text className="text-center text-black font-semibold text-lg">
            Send Reset Link
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-[#f49b33] text-center underline text-sm mt-4">
            Go back to Sign In
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


// app/ForgotPassword.jsx





// import { useRouter } from "expo-router";
// import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useState } from "react";
// import { sendPasswordResetEmail } from "firebase/auth";
// import { auth } from "../firebaseConfig"; // ✅ correct path to root-level file

// export default function ForgotPassword() {
//   const [email, setEmail] = useState("");
//   const router = useRouter();

//   const handleResetPassword = async () => {
//     if (!email.includes("@")) {
//       Alert.alert("Invalid Email", "Please enter a valid email address.");
//       return;
//     }

//     try {
//       await sendPasswordResetEmail(auth, email);
//       Alert.alert(
//         "Success",
//         `Password reset email sent to ${email}`,
//         [
//           {
//             text: "OK",
//             onPress: () => router.push("/signin"), // ✅ Go to signin screen
//           },
//         ]
//       );
//     } catch (error) {
//       Alert.alert("Error", error.message);
//     }
//   };

//   return (
//     <SafeAreaView className="flex-1 bg-[#2b2b2b] px-6 justify-center">
//       <View className="space-y-6">
//         <Text className="text-white text-3xl font-bold text-center">
//           Forgot Password
//         </Text>

//         <Text className="text-white text-sm text-center">
//           Enter your email and we’ll send you instructions to reset your password.
//         </Text>

//         <TextInput
//           placeholder="Enter your email"
//           placeholderTextColor="#ccc"
//           className="border border-[#f49b33] p-3 rounded-md text-white"
//           keyboardType="email-address"
//           autoCapitalize="none"
//           value={email}
//           onChangeText={setEmail}
//         />

//         <TouchableOpacity
//           onPress={handleResetPassword}
//           className="bg-[#f49b33] py-3 rounded-md"
//         >
//           <Text className="text-center text-black font-semibold text-lg">
//             Send Reset Link
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => router.push("/signin")}>
//           <Text className="text-[#f49b33] text-center underline text-sm mt-4">
//             Go back to Sign In
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }
