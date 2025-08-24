
import validationSchema from '@/utils/authSchema';
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
import { doc, getFirestore, setDoc, } from 'firebase/firestore';
import { Formik } from "formik";
import React from 'react';
import { Alert, Image, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import logo from "../../assets/images/dinetimelogo.png";
import entryIng from "../../assets/images/Frame.png";
import AsyncStorage from '@react-native-async-storage/async-storage';

const Signup = () => {

    const router = useRouter();
    const auth = getAuth();
    const db = getFirestore();

    const handleGuest = async () => {
        await AsyncStorage.setItem("isGuest", "true");
        router.push("/home");
    };
    const handleSignup = async (values) => {
        try {
            const userCredentials = await createUserWithEmailAndPassword(
                auth, values.email, values.password
            )
            const user = userCredentials.user;

            await setDoc(doc(db, "users", user.uid), {
                email: values.email,
                createdAt: new Date()
            });
            await AsyncStorage.setItem("userEmail", values.email);
            await AsyncStorage.setItem("userEmail", "false");
            router.push("/home")
        } catch (error) {
            if (error.code === "auth/email-already-in-use") {
                Alert.alert(
                    "Signup Failed",
                    "This email is address is  alreday in use.Please use a different email", [{ text: "OK" }]
                );
            }
            else {
                Alert.alert(
                    "Signup Error",
                    "An unexpected error occurred.Please try again leater.", [{ text: "OK" }]
                );
            }
        }
    };
    return (
        <SafeAreaView className={`bg-[#2b2b2b]`}>
            <ScrollView contentContainerStyle={{ height: "100%" }}>
                <View className="mt-2 flex justify-center items-center ">
                    <Image source={logo} style={{ width: 250, height: 130 }} />
                    <Text className=" text-lg text-center text-white font-bold mb-10 ">
                        Let's get you started
                    </Text>
                    <View className='w-5/6 '>
                        <Formik
                            initialValues={{ email: "", password: "" }}
                            validationSchema={validationSchema}
                            onSubmit={handleSignup}>
                            {({
                                handleChange, handleBlur, handleSubmit, values, errors, touched, }) => (
                                <View className='w-full'>
                                    <Text className='text-[#f49b33] mt-4 mb-2 '>Email</Text>
                                    <TextInput
                                        className='m-h-10 border text-white border-white text-lg rounded px-2 '
                                        keyboardType='email-address'
                                        onChangeText={handleChange("email")}
                                        value={values.email}
                                        onBlur={handleBlur("email")}
                                    />
                                    {touched.email && errors.email && (
                                        <Text className="text-red-500 text-xs mb-2   " >{errors.email} </Text>
                                    )}
                                    <Text className='text-[#f49b33] mt-4 mb-2 ' > Password</Text>
                                    <TextInput
                                        className='m-h-10 text-lg border text-white border-white rounded px-2 '
                                        secureTextEntry
                                        onChangeText={handleChange("password")}
                                        value={values.password}
                                        onBlur={handleBlur("password")}
                                    />
                                    {touched.password && errors.password && (<Text className="text-red-500 text-xs mb-2   " >{errors.password} </Text>
                                    )}
                                    <TouchableOpacity
                                        onPress={handleSubmit}
                                        className="p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10 ">
                                        <Text className="text-xl  font-semibold text-center"> Sign up </Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </Formik>
                        <View>
                            <TouchableOpacity
                                className=" flex flex-row mt-4 p-2 justify-center items-center "
                                onPress={() => router.push("/signin")}
                            >
                                <Text className="text-white font-semibold  ">Already a User? </Text>
                                <Text className="text-xl font-semibold underline text-[#f49b33] ">
                                    Sign in
                                </Text>
                            </TouchableOpacity>
                            <Text className="text-center text-base font-semibold mt-2 text-white">
                                <View className="border-b-2 border-[#f49b33] p-2 mb-2 w-24 " />  or {" "}
                                <View className="border-b-2  border-[#f49b33] p-2 mb-2 w-24 " />
                            </Text>
                            <TouchableOpacity
                                className=" flex flex-row mb-4 p-2 justify-center items-center "
                                onPress={handleGuest}
                            >
                                <Text className="text-white font-semibold ">Be a</Text>
                                <Text className="text-xl font-semibold underline text-[#f49b33] ">
                                    {"  "}
                                    Guest User
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <View className=" flex-1  ">
                    <Image source={entryIng} className="h-full w-full" resizeMode="contain" />
                </View>
                <StatusBar barstyle={"light-content"} backgroundColor={"#2b2b2b"} />
            </ScrollView>
        </SafeAreaView>
    )
}

export default Signup