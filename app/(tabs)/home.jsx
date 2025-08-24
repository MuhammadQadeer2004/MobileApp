import { db } from '@/config/firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { collection, getDocs, query } from 'firebase/firestore';
import React, { useEffect, useState, useRef } from 'react';
import { ActivityIndicator, FlatList, Image, Platform, ScrollView, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import banner from "../../assets/images/homeBanner.png";
// import { BlurView } from "expo-blur";
import { Ionicons } from '@expo/vector-icons';
import logo from "../../assets/images/dinetimelogo.png";

export default function Home() {
  const router = useRouter();
  const [restaurants, setRestaurants] = useState([]);

  const temp = async () => {
    await AsyncStorage.getItem("isGuest");
    await AsyncStorage.getItem("userEmail");
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => router.push(`/restaurant/${item.name}`)}
      className="bg-[#5f5f5f] max-h-64 max-w-xs flex justify-center rounded-lg p-4 mx-4 shadow-md"
    >
      <Image
        resizeMode="cover"
        source={{ uri: item.image }}
        className="mt-2 h-28 mb-1 rounded-lg"
      />
      <Text className='text-white text-lg font-bold mb-2'>{item.name}</Text>
      <Text className='text-white text-base mb-2'>{item.address}</Text>
      <Text className='text-white text-base mb-2'>
        Open: {item.opening} - Close: {item.closing}
      </Text>
    </TouchableOpacity>
  );

  const getRestaurants = async () => {
    const q = query(collection(db, "restaurants"));
    const res = await getDocs(q);
    res.forEach((item) => {
      setRestaurants((prev) => [...prev, item.data()]);
    });
  };

  useEffect(() => {
    getRestaurants();
    temp();
  }, []);

  // Custom slider images
  const [images] = useState([
    require('../../assets/images/image1.jpg'),
    require('../../assets/images/image2.jpg'),
    require('../../assets/images/image3.jpg'),
    require('../../assets/images/image4.jpg'),
    require('../../assets/images/image5.jpg'),
  ]);

  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const width = Dimensions.get("window").width;

  // Autoplay effect
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % images.length;
      scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
      setCurrentIndex(nextIndex);
    }, 3000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <SafeAreaView
      style={[
        { backgroundColor: "#2b2b2b", flex: 1 },
        Platform.OS === "android" && { paddingBottom: 60 },
        Platform.OS === "ios" && { paddingBottom: 20 },
      ]}
    >
      {/* Sticky Settings Button */}
      <View
        style={{
          position: "absolute",
          top: 50,
          right: 15,
          zIndex: 999,
        }}
      >
        <TouchableOpacity
          onPress={() => router.push("../setting")}
          className="p-3 bg-[#f49b33] rounded-full shadow-lg"
        >
          <Ionicons name="settings-sharp" size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* Header */}
      <View className="flex items-center mt-2">
        <View className="bg-[#5f5f5f] w-11/12 rounded-lg shadow-lg justify-between items-center flex flex-row p-2">
          <View className="flex flex-row">
            <Text
              className={`text-base h-10 ${Platform.OS === "ios" ? "pt-[8px]" : "pt-1"} align-middle text-white`}
            >
              Welcome To
            </Text>
            <Image resizeMode="cover" className={"w-20 h-12"} source={logo} />
          </View>
        </View>
      </View>

      <ScrollView stickyHeaderIndices={[0]}>
        {/* Custom Slider */}
        <View style={{ height: 200 }}>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setCurrentIndex(index);
            }}
          >
            {images.map((img, index) => (
              <Image
                key={index}
                source={img}
                style={{
                  width: width,
                  height: 200,
                  resizeMode: "cover",
                }}
              />
            ))}
          </ScrollView>

          {/* Dots */}
          <View style={{
            position: "absolute",
            bottom: 2,
            flexDirection: "row",
            alignSelf: "center"
          }}>
            {images.map((_, index) => (
              <View
                key={index}
                style={{
                  height: 8,
                  width: 8,
                  borderRadius: 4,
                  margin: 5,
                  backgroundColor: index === currentIndex ? "#fb9b33" : "#ccc"
                }}
              />
            ))}
          </View>
        </View>

        {/* Banner */}
        {/* <ImageBackground
          resizeMode="cover"
          className="mb-4 w-full bg-[#2b2b2b] h-52 items-center justify-center"
          source={banner}>
          <BlurView
            intensity={Platform.OS === "android" ? 100 : 25}
            tint="dark"
            className="w-full p-4 shadow-lg">
            <Text className="text-center text-3xl font-bold text-white">
              Dine with your loved ones
            </Text>
          </BlurView>
        </ImageBackground> */}


        {/* Special Discount */}
        <View className='p-4 flex-row items-center bg-[#2b2b2b]'>
          <Text className='text-3xl text-white mr-2 font-semibold'>
            Special Discount % Offer
          </Text>
        </View>
        {
          restaurants.length > 0 ?
            <FlatList
              data={restaurants}
              renderItem={renderItem}
              horizontal
              contentContainerStyle={{ padding: 16 }}
              showsHorizontalScrollIndicator={false}
              scrollEnabled={true}
            /> :
            <ActivityIndicator animating color={"#fb9b33"} />
        }

        {/* Our Restaurants */}
        <View className='p-4 flex-row items-center bg-[#2b2b2b]'>
          <Text className='text-3xl text-[#fb9b33] mr-2 font-semibold'>
            Our Restaurants
          </Text>
        </View>
        {
          restaurants.length > 0 ?
            <FlatList
              data={restaurants}
              renderItem={renderItem}
              horizontal
              contentContainerStyle={{ padding: 16 }}
              showsHorizontalScrollIndicator={false}
              scrollEnabled={true}
            /> :
            <ActivityIndicator animating color={"#fb9b33"} />
        }
      </ScrollView>
    </SafeAreaView>
  );
}
