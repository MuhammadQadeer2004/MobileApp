import { View, Text, Image, Platform, ImageBackground, ScrollView, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import logo from "../../assets/images/dinetimelogo.png";
import banner from "../../assets/images/homeBanner.png";
import { BlurView } from "expo-blur"
import { collection, getDocs, query } from 'firebase/firestore';
import { db } from '@/config/firebaseConfig';

export default function Home() {
const [restaurants, setRestaurants] = useState([]);
  const renderItem = ({ item }) => (
    <TouchableOpacity className="bg-[#5f5f5f] max-h-64 max-w-xs flex justify-center rounded-lg p-4 mx-4  shadow-md">
      <Image resizeMode="cover" source={{ uri: item.image }} className="mt-2 h-28 mb-1 rounded-lg " />
      <Text className=' text-white text-lg font-bold mb-2'>{item.name} </Text>
      <Text className=' text-white text-base mb-2'>{item.address} </Text>
      <Text className=' text-white text-base mb-2'>Open: {item.opening} - Colse: {item.closing} </Text>

    </TouchableOpacity>
  );

  const getRestaurants = async () => {
    const q = query(collection(db, "restaurants"));
    const res = await getDocs(q);

    res.forEach((item) => {
      setRestaurants((prev) => [...prev,item.data()]);
    })
  };
  useEffect(() => {
    getRestaurants();
  }, []);

  return (
    <SafeAreaView style={[{ backgroundColor: "#2b2b2b" },
      Platform.OS == "android" && {paddingBottom: 60 },
      Platform.OS == "ios" && {paddingBottom: 20 },
    ]} >
      <View className="flex items-center">
        <View className="bg-[#5f5f5f] w-11/12 rounded-lg shadow-lg justify-between items-center flex flex-row p-2" >
          <View className="flex flex-row ">
            <Text className={`text-base h-10 
              ${Platform.OS == "ios" ? "pt-[8px]" : "pt-1"} align-middle text-white `} >
              {" "}
              Wellcome To{" "}
            </Text>
            <Image resizeMode="cover" className={"w-20 h-12"} source={logo} />
          </View>
        </View>
      </View>
      <ScrollView stickyHeaderIndices={[0]}>
        <ImageBackground
          resizeMode="cover"
          className="my-4 w-full h-52 bg-[#2b2b2b] items-center justify-center" source={banner}>
          <BlurView intensity={Platform.OS === "android" ? 100 : 25} tint="dark" className="w-full p-4 shadow-lg ">
            <Text className="text-center font-bold text-3xl text-white">Dine with love ones </Text>
          </BlurView>
        </ImageBackground>
        <View className='p-4 flex-row items-center bg-[#2b2b2b] '>
          <Text className='text-3xl text-white mr-2 font-semibold'>
            Special Discount % Offer
          </Text>
        </View>
        {
          restaurants.length > 0 ?
            <FlatList data={restaurants} renderItem={renderItem} horizontal contentContainerStyle={{ padding: 16 }} showsHorizontalScrollIndicator={false} scrollEnabled={true} /> : <ActivityIndicator animating color={"#fb9b33"} />
        }

        <View className='p-4 flex-row items-center bg-[#2b2b2b] '>
          <Text className='text-3xl text-[#fb9b33] mr-2 font-semibold'>
          Our Restaurants
          </Text>
        </View>
        {
          restaurants.length > 0 ?
            <FlatList data={restaurants} renderItem={renderItem} horizontal contentContainerStyle={{ padding: 16 }} showsHorizontalScrollIndicator={false} scrollEnabled={true} /> : <ActivityIndicator animating color={"#fb9b33"} />
        }

      </ScrollView>

    </SafeAreaView>
  )
};