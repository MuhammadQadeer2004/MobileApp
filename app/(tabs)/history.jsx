import { View, Text, FlatList, Alert, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { collection, getDocs, getFirestore, query, where } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const History = () => {
  const [userEmail, setUserEmail] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const db = getFirestore();

  //  1. Component mount par email fetch karna
  useEffect(() => {
    const fetchUserEmail = async () => {
      try {
        const email = await AsyncStorage.getItem("userEmail");
        if (email) {
          //  Space remove & lowercase to avoid mismatch
          setUserEmail(email.trim().toLowerCase());
        } else {
          console.log("⚠️ No userEmail found in AsyncStorage");
        }
      } catch (err) {
        console.log("Error reading userEmail:", err);
      }
    };

    fetchUserEmail();
  }, []);

  //  2. Firestore se booking fetch function
  const fetchBookings = async () => {
    console.log("🔍 Fetching bookings for:", userEmail); // Debug print

    if (userEmail) {
      try {
        const bookingCollection = collection(db, "bookings");

        //  Trim + lowercase ensure match hota rahe
        const bookingQuery = query(
          bookingCollection,
          where("email", "==", userEmail.trim().toLowerCase())
        );

        const bookingSnapshot = await getDocs(bookingQuery);

        const bookingList = bookingSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        console.log(" Found bookings:", bookingList); // Debug log
        setBookings(bookingList);
      } catch (error) {
        console.log(" Error fetching bookings:", error);
        Alert.alert("Error", "Could not fetch bookings");
      }
    } else {
      console.log("⚠️ No user email found, skipping fetch");
    }

    setLoading(false);
  };

  //  3. Email change hone par bookings fetch karna
  useEffect(() => {
    fetchBookings();
  }, [userEmail]);

  //  4. Loading screen
  if (loading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-[#2b2b2b]">
        <Text className="text-white">Loading....</Text>
      </SafeAreaView>
    );
  }

  //  5. Final render
  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      {userEmail ? (
        bookings.length > 0 ? (
          <FlatList
            data={bookings}
            onRefresh={fetchBookings}
            refreshing={loading}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View className="p-4 border-b border-[#fb9b33]">
                <Text className="text-white"> Date: {item.date}</Text>
                <Text className="text-white"> Slot: {item.slot}</Text>
                <Text className="text-white"> Guests: {item.guests}</Text>
                <Text className="text-white"> Restaurant: {item?.restaurant}</Text>
                <Text className="text-white"> Email: {item.email}</Text>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        ) : (
          // Agar email mila but bookings empty hain
          <View className="flex-1 justify-center items-center">
            <Text className="text-white mb-4">No bookings found.</Text>
          </View>
        )
      ) : (
        // Agar email hi nahi mila (user sign in nahi)
        <View className="flex-1 justify-center items-center">
          <Text className="text-white mb-4">
            Please sign in to view your booking history
          </Text>
          <TouchableOpacity
            onPress={() => router.push("/signin")}
            className="p-2 my-2 bg-[#f49b33] rounded-lg mt-10"
          >
            <Text className="text-lg font-semibold text-center">Sign In</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default History;


// import { View, Text, FlatList, Alert, TouchableOpacity } from "react-native";
// import React, { useEffect, useState } from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useRouter } from "expo-router";
// import {collection,getDocs,getFirestore,query,where,} from "firebase/firestore";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// const history = () => {
//   const [userEmail, setUserEmail] = useState(null);
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const router = useRouter();
//   const db = getFirestore();

//   useEffect(() => {
//     const fetchUserEmail = async () => {
//       const email = await AsyncStorage.getItem("userEmail");
//       setUserEmail(email);
//     };

//     fetchUserEmail();
//   }, []);
//   const fetchBookings = async () => {
//     if (userEmail) {
//       try {
//         const bookingCollection = collection(db, "bookings");
//         const bookingQuery = query(
//           bookingCollection,
//           where("email", "==", userEmail)
//         );
//         const bookingSnapshot = await getDocs(bookingQuery);

//         const bookingList = bookingSnapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));
//         setBookings(bookingList);
//         console.log("Data is here:", bookingList, bookingSnapshot);
//       } catch (error) {
//         console.log(error);

//         Alert.alert("Error", "Could not fetch bookings");
//       }
//     }
//     setLoading(false);
//   };
//   useEffect(() => {
//     fetchBookings();
//   }, [userEmail]);

//   if (loading) {
//     return (
//       <SafeAreaView className="flex-1 justify-center items-center bg-[#2b2b2b]">
//         <Text>Loading....</Text>
//       </SafeAreaView>
//     );
//   }
//   return (
//     <SafeAreaView className="flex-1 bg-[#2b2b2b]">
//       {userEmail ? (
//         <FlatList
//           data={bookings}
//           onRefresh={fetchBookings}
//           refreshing={loading}
//           keyExtractor={(item) => item.id}
//           renderItem={({ item }) => (
//             <View className="p-4 border-b border-[#fb9b33]">
//               <Text className="text-white">Date:{item.date}</Text>
//               <Text className="text-white">Slot:{item.slot}</Text>
//               <Text className="text-white">Guests:{item.guests}</Text>
//               <Text className="text-white">Restaurant:{item?.restaurant}</Text>
//               <Text className="text-white">Email:{item.email}</Text>
//             </View>
//           )}
//           contentContainerStyle={{ paddingBottom: 20 }}
//         />
//       ) : (
//         <View className="flex-1 justify-center items-center">
//           <Text className="text-white mb-4">
//             Please sign in to view your booking history
//           </Text>
//           <TouchableOpacity
//             onPress={() => router.push("/signin")}
//             className="p-2 my-2 bg-[#f49b33]  text-black rounded-lg mt-10"
//           >
//             <Text className="text-lg font-semibold text-center">Sign In</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </SafeAreaView>
//   );
// };

// export default history;