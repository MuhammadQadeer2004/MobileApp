import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import {
  Image,
  Modal,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";

export default function ExplorePopup() {
  const sections = [
    {
      title: "US Metropolitan",
      items: [
        { name: "Las Vegas", image: "https://picsum.photos/400/250?1" },
        { name: "Atlanta", image: "https://picsum.photos/400/250?2" },
        { name: "Chicago", image: "https://picsum.photos/400/250?3" },
      ],
    },
    {
      title: "US Holidays",
      items: [
        { name: "Weekend", image: "https://picsum.photos/400/250?4" },
        { name: "Thanksgiving Weekend", image: "https://picsum.photos/400/250?5" },
        { name: "Halloween Weekend", image: "https://picsum.photos/400/250?6" },
      ],
    },
    {
      title: "All Cities",
      items: [
        { name: "Toronto", image: "https://picsum.photos/400/250?7" },
        { name: "Vancouver", image: "https://picsum.photos/400/250?8" },
        { name: "New York", image: "https://picsum.photos/400/250?9" },
      ],
    },
  ];

  const [visible, setVisible] = useState(true);

  const [country, setCountry] = useState("");
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-black/50 justify-center items-center">
      <Modal visible={visible} animationType="fade" transparent={true}>
        <View className="w-full bg-gray-200 rounded-t-2xl py-20 top-52">
          {/* Close Button */}
          <TouchableOpacity
            className="absolute right-3 top-3 bg-red-500 px-3 py-2 rounded-md"
            onPress={() => setVisible(false)}
          >
            <Text className="text-white font-bold">X</Text>
          </TouchableOpacity>

          {/* Filters & Pickers */}
          <View className="bg-black/50 py-3">
            {/* Row 1: Country & Destination */}
            <View className="flex-row mb-3 items-center m-3">
              <View className="flex-1 mr-2 bg-gray-700 rounded-md">
                <Picker
                  selectedValue={country}
                  onValueChange={(itemValue) => setCountry(itemValue)}
                  style={{ color: "white" }}
                >
                  <Picker.Item label="Country" value="" />
                  <Picker.Item label="USA" value="usa" />
                  <Picker.Item label="Pakistan" value="pk" />
                  <Picker.Item label="UAE" value="uae" />
                </Picker>
              </View>

              <View className="flex-1 ml-2 bg-gray-700 rounded-md">
                <Picker
                  selectedValue={destination}
                  onValueChange={(itemValue) => setDestination(itemValue)}
                  style={{ color: "white" }}
                >
                  <Picker.Item label="Where to?" value="" />
                  <Picker.Item label="New York" value="ny" />
                  <Picker.Item label="Dubai" value="dubai" />
                  <Picker.Item label="Lahore" value="lahore" />
                </Picker>
              </View>
              <TouchableOpacity className="ml-2 bg-blue-600 px-4 py-4 rounded-md items-center">
                <Text className="text-white font-bold">Apply</Text>
              </TouchableOpacity>
            </View>

            {/* Row 2: Date Pickers */}
            <View className="flex-row mb-4 items-center m-3">
              {/* Start */}
              <TouchableOpacity
                className="flex-1 mr-2 bg-gray-700 flex-row items-center justify-between px-4 py-3 rounded-md"
                onPress={() => setShowStart(true)}
              >
                <Text className="text-white">Start</Text>
                <Ionicons name="calendar" size={20} color="white" />
              </TouchableOpacity>
              {showStart && (
                <DateTimePicker
                  value={startDate}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    setShowStart(false);
                    if (selectedDate) setStartDate(selectedDate);
                  }}
                />
              )}
              {/* End */}
              <TouchableOpacity
                className="flex-1 ml-2 bg-gray-700 flex-row items-center justify-between px-4 py-3 rounded-md"
                onPress={() => setShowEnd(true)}
              >
                <Text className="text-white">End</Text>
                <Ionicons name="calendar" size={20} color="white" />
              </TouchableOpacity>
              {showEnd && (
                <DateTimePicker
                  value={endDate}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    setShowEnd(false);
                    if (selectedDate) setEndDate(selectedDate);
                  }}
                />
              )}
              <TouchableOpacity
                className="ml-2 bg-sky-500 px-4 py-3 rounded-md items-center"
                onPress={() => {
                  setCountry("");
                  setDestination("");
                  setStartDate(new Date());
                  setEndDate(new Date());
                }}
              >
                <Text className="text-white font-bold">Reset</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Row 3: Bottom Buttons */}
          <View className="bg-gray-200 flex-row justify-between py-6 rounded-b-2xl">
            <TouchableOpacity className="flex-1 bg-yellow-400 py-3 m-1 rounded-md">
              <Text className="text-center">Flights</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-green-600 py-3 m-1 rounded-md">
              <Text className="text-white text-center">Rentals</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-purple-700 py-3 m-1 rounded-md">
              <Text className="text-white text-center">Hotels</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-orange-500 py-3 m-1 rounded-md">
              <Text className="text-center">Taxi</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-sky-400 py-3 m-1 rounded-md">
              <Text className="text-center">Luxury</Text>
            </TouchableOpacity>
          </View>

          {/* Only images scroll */}
          <ScrollView className="max-h-80">
            {sections.map((section, index) => (
              <View key={index} className="my-3">
                <Text className="text-lg font-bold ml-3">{section.title}</Text>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  className="mt-3"
                >
                  {section.items.map((item, idx) => (
                    <TouchableOpacity
                      key={idx}
                      className="ml-3 rounded-xl overflow-hidden w-[150px]"
                    >
                      <Image
                        source={{ uri: item.image }}
                        className="w-full h-24 rounded-xl"
                        resizeMode="cover"
                      />
                      <View className="absolute bottom-1 left-1 right-1">
                        <Text className="text-white font-bold">{item.name}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}






// import { Ionicons } from "@expo/vector-icons";
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { Picker } from '@react-native-picker/picker';
// import React, { useState, useRef } from 'react';
// import { FlatList, ImageBackground, Modal, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";


// export default function explorePopup() {

//   const data = [
//     {
//       title: 'US Metropolitan',
//       items: [
//         { name: 'Las Vegas', image: 'https://picsum.photos/200/300?1', link: 'https://example.com/lasvegas' },
//         { name: 'Atlanta', image: 'https://picsum.photos/200/300?2', link: 'https://example.com/atlanta' },
//       ],
//     },
//     {
//       title: 'US Holidays',
//       items: [
//         { name: 'Thanksgiving Weekend', image: 'https://picsum.photos/200/300?3', link: 'https://example.com/thanksgiving' },
//         { name: 'Halloween Weekend', image: 'https://picsum.photos/200/300?4', link: 'https://example.com/halloween' },
//       ],
//     },
//     {
//       title: 'All Cities',
//       items: [
//         { name: 'Toronto', image: 'https://picsum.photos/200/300?5', link: 'https://example.com/toronto' },
//         { name: 'Vancouver', image: 'https://picsum.photos/200/300?6', link: 'https://example.com/vancouver' },
//       ],
//     },
//   ];

//   const renderItem = ({ item }) => (
//     <TouchableOpacity className="mr-3">
//       <ImageBackground
//         source={{ uri: item.image }}
//         imageStyle={{ borderRadius: 12 }}
//         className="w-40 h-28 rounded-xl overflow-hidden justify-end"
//       >
//         <View className="bg-black/40 px-2 py-1 rounded-b-xl">
//           <Text className="text-white font-bold text-sm ">{item.name}</Text>
//         </View>
//       </ImageBackground>
//     </TouchableOpacity>
//   );

//   const [visible, setVisible] = useState(true);

//   const [country, setCountry] = useState("");
//   const [destination, setDestination] = useState("");
//   const [startDate, setStartDate] = useState(new Date());
//   const [endDate, setEndDate] = useState(new Date());

//   const [showStart, setShowStart] = useState(false);
//   const [showEnd, setShowEnd] = useState(false);


//   return (

//     <SafeAreaView className="flex-1 bg-black/50 justify-center items-center">


//       <Modal visible={visible} animationType="fade" transparent={true}>


//         <View className="w-[100%] bg-gray-200 rounded-t-2xl py-20 top-52">

//           {/* Close Button */}
//           <TouchableOpacity
//             className="absolute right-3 top-3 bg-red-500 px-3 py-2 rounded-md"
//             onPress={() => setVisible(false)} >
//             <Text className="text-white font-bold">X</Text>
//           </TouchableOpacity>

//           <View className="bg-black/50 py-3">
//             {/* Row 1: Country & Destination */}
//             <View className="flex-row mb-3 items-center m-3">
//               <View className="flex-1 mr-2 bg-gray-700 rounded-md">
//                 <Picker
//                   selectedValue={country}
//                   onValueChange={(itemValue) => setCountry(itemValue)}
//                   style={{ color: "white" }}
//                 >
//                   <Picker.Item label="Country" value="" />
//                   <Picker.Item label="USA" value="usa" />
//                   <Picker.Item label="Pakistan" value="pk" />
//                   <Picker.Item label="UAE" value="uae" />
//                 </Picker>
//               </View>

//               <View className="flex-1 ml-2 bg-gray-700 rounded-md">
//                 <Picker
//                   selectedValue={destination}
//                   onValueChange={(itemValue) => setDestination(itemValue)}
//                   style={{ color: "white" }}>
//                   <Picker.Item label="Where to?" value="" />
//                   <Picker.Item label="New York" value="ny" />
//                   <Picker.Item label="Dubai" value="dubai" />
//                   <Picker.Item label="Lahore" value="lahore" />
//                 </Picker>
//               </View>
//               <TouchableOpacity className="ml-2 bg-blue-600 px-4 py-4 rounded-md items-center">
//                 <Text className="text-white font-bold">Apply</Text>
//               </TouchableOpacity>
//             </View>
//             <View className="flex-row mb-4 items-center m-3">
//               {/* Start */}
//               <TouchableOpacity
//                 className="flex-1 mr-2 bg-gray-700 flex-row items-center justify-between px-4 py-3 rounded-md"
//                 onPress={() => setShowStart(true)}>
//                 <Text className="text-white">Start</Text>
//                 <Ionicons name="calendar" size={20} color="white" />
//               </TouchableOpacity>
//               {showStart && (
//                 <DateTimePicker
//                   value={startDate}
//                   mode="date"
//                   display="default"
//                   onChange={(event, selectedDate) => {
//                     setShowStart(false);
//                     if (selectedDate) setStartDate(selectedDate);
//                   }} />
//               )}
//               {/* End */}
//               <TouchableOpacity
//                 className="flex-1 ml-2 bg-gray-700 flex-row items-center justify-between px-4 py-3 rounded-md"
//                 onPress={() => setShowEnd(true)}>
//                 <Text className="text-white">End</Text>
//                 <Ionicons name="calendar" size={20} color="white" />
//               </TouchableOpacity>
//               {showEnd && (
//                 <DateTimePicker
//                   value={endDate}
//                   mode="date"
//                   display="default"
//                   onChange={(event, selectedDate) => {
//                     setShowEnd(false);
//                     if (selectedDate) setEndDate(selectedDate);
//                   }}
//                 />
//               )}
//               <TouchableOpacity
//                 className="ml-2 bg-sky-500 px-4 py-3 rounded-md items-center"
//                 onPress={() => {
//                   setCountry("");
//                   setDestination("");
//                   setStartDate(new Date());
//                   setEndDate(new Date());
//                 }}>
//                 <Text className="text-white font-bold">Reset</Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           {/*  Row 4: Bottom Buttons */}
//           <View className="bg-gray-200 flex-row justify-between py-6 rounded-b-2xl">
//             <TouchableOpacity className="flex-1 bg-yellow-400 py-3 m-1 rounded-md">
//               <Text className="text-center">Flights</Text>
//             </TouchableOpacity>
//             <TouchableOpacity className="flex-1 bg-green-600 py-3 m-1 rounded-md">
//               <Text className="text-white text-center">Rentals</Text>
//             </TouchableOpacity>
//             <TouchableOpacity className="flex-1 bg-purple-700 py-3 m-1 rounded-md">
//               <Text className="text-white text-center">Hotels</Text>

//             </TouchableOpacity>
//             <TouchableOpacity className="flex-1 bg-orange-500 py-3 m-1 rounded-md">
//               <Text className="text-center">Taxi</Text>
//             </TouchableOpacity>
//             <TouchableOpacity className="flex-1 bg-sky-400 py-3 m-1 rounded-md">
//               <Text className="text-center">Luxury</Text>
//             </TouchableOpacity>
//           </View>
//           {data.map((section, index) => (
//             <View key={index} className="my-3 m-3">
//               <Text className="text-lg font-bold mb-2">{section.title}</Text>
//               <FlatList
//                 data={section.items}
//                 renderItem={renderItem}
//                 keyExtractor={(item, i) => i.toString()}
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//               />
//             </View>
//           ))}
//         </View>

//       </Modal>

//     </SafeAreaView>
//   )
// };

