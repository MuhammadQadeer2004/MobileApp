
import validationSchema from '@/utils/authSchema';
import { useRouter } from "expo-router";
import { Formik } from "formik";
import React from 'react';
import { Image, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import logo from "../../assets/images/dinetimelogo.png";
import entryIng from "../../assets/images/Frame.png";
const Signup = () => {
    const router = useRouter();
    const handleSignin = () => { };
    return (
        <SafeAreaView className={`bg-[#2b2b2b]`}>
            <ScrollView contentContainerStyle={{ height: "100%" }}>
                <View className=" mt-32   flex justify-center items-center ">
                    <Image source={logo} style={{ width: 250, height: 130 }} />
                    {/* <Text className=" text-lg text-center text-white font-bold mb-10 ">
                        Let's get you started
                    </Text> */}
                    <View className='w-5/6 '>
                        <Formik
                            initialValues={{ email: "", password: "" }}
                            validationSchema={validationSchema}
                            onSubmit={handleSignin}>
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
                                        <Text className="text-xl  font-semibold text-center"> Sign in </Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </Formik>
                        <View>
                            <TouchableOpacity
                                className=" flex flex-row mt-4 p-2 justify-center items-center "
                                onPress={() => router.push("/signup")}
                            >
                                <Text className="text-white font-semibold  ">New User? </Text>
                                <Text className="text-xl font-semibold underline text-[#f49b33] ">
                                    Sign up
                                </Text>
                            </TouchableOpacity>
                            <Text className="text-center text-base font-semibold mt-2 text-white">
                                <View className="border-b-2 border-[#f49b33] p-2 mb-2 w-24 " />  or {" "}
                                <View className="border-b-2  border-[#f49b33] p-2 mb-2 w-24 " />
                            </Text>
                            <TouchableOpacity
                                className=" flex flex-row mb-4 p-2 justify-center items-center "
                                onPress={() => router.push("/home")}
                            >
                                <Text className="text-white font-semibold  ">Be a</Text>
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


// import validationSchema from '@/utils/authSchema';
// import { useRouter } from "expo-router";
// import { Formik } from "formik";
// import React from 'react';
// import {
//     Image, ImageBackground, ScrollView, StatusBar,
//     Text, TextInput, TouchableOpacity, View
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// import logo from "../../assets/images/dinetimelogo.png";
// import entryIng from "../../assets/images/Frame.png";
// import bgImage from "../../assets/images/gif.png";

// const Signup = () => {
//     const router = useRouter();
//     const handleSignin = () => { };

//     return (
//         <SafeAreaView style={{ flex: 1 }}>
//             <ImageBackground
//                 source={bgImage}
//                 style={{ flex: 1 }}
//                 resizeMode="cover"
//                 imageStyle={{ opacity: 0.6 }} // soft background
//             >
//                 <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
//                     <View style={{ alignItems: 'center', paddingHorizontal: 20 }}>
//                         <Image source={logo} style={{ width: 250, height: 130, marginBottom: 20 }} />

//                         <Formik
//                             initialValues={{ email: "", password: "" }}
//                             validationSchema={validationSchema}
//                             onSubmit={handleSignin}
//                         >
//                             {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
//                                 <View style={{ width: '100%', maxWidth: 400 }}>
//                                     <Text style={{ color: '#1a1a1a', marginTop: 10, marginBottom: 4, fontWeight: 'bold' }}>Email</Text>
//                                     <TextInput
//                                         placeholder='Enter your email'
//                                         placeholderTextColor="#666"
//                                         style={{
//                                             height: 45,
//                                             borderWidth: 1,
//                                             borderColor: 'black',
//                                             color: 'black',
//                                             backgroundColor: '#ffffffcc', // translucent white
//                                             borderRadius: 8,
//                                             paddingHorizontal: 10,
//                                         }}
//                                         keyboardType='email-address'
//                                         onChangeText={handleChange("email")}
//                                         value={values.email}
//                                         onBlur={handleBlur("email")}
//                                     />
//                                     {touched.email && errors.email && (
//                                         <Text style={{ color: 'red', fontSize: 12, marginTop: 4 }}>{errors.email}</Text>
//                                     )}

//                                     <Text style={{ color: '#1a1a1a', marginTop: 16, marginBottom: 4, fontWeight: 'bold' }}>Password</Text>
//                                     <TextInput
//                                         placeholder='Enter your password'
//                                         placeholderTextColor="#666"
//                                         style={{
//                                             height: 45,
//                                             borderWidth: 1,
//                                             borderColor: 'black',
//                                             color: '#000',
//                                             backgroundColor: '#ffffffcc',
//                                             borderRadius: 8,
//                                             paddingHorizontal: 10,
//                                         }}
//                                         secureTextEntry
//                                         onChangeText={handleChange("password")}
//                                         value={values.password}
//                                         onBlur={handleBlur("password")}
//                                     />
//                                     {touched.password && errors.password && (
//                                         <Text style={{ color: 'red', fontSize: 12, marginTop: 4 }}>{errors.password}</Text>
//                                     )}

//                                     <TouchableOpacity
//                                         onPress={handleSubmit}
//                                         style={{
//                                             backgroundColor: '#f49b33',
//                                             paddingVertical: 12,
//                                             borderRadius: 8,
//                                             marginTop: 30,
//                                         }}
//                                     >
//                                         <Text style={{
//                                             fontSize: 18,
//                                             fontWeight: 'bold',
//                                             color: '#000',
//                                             textAlign: 'center',
//                                         }}>
//                                             Sign in
//                                         </Text>
//                                     </TouchableOpacity>
//                                 </View>
//                             )}
//                         </Formik>

//                         {/* Navigation Options */}
//                         <View style={{ marginTop: 20, alignItems: 'center' }}>
//                             <TouchableOpacity
//                                 onPress={() => router.push("/signup")}
//                                 style={{ flexDirection: 'row', alignItems: 'center' }}
//                             >
//                                 <Text style={{ color: '#1a1a1a', fontWeight: 'bold' }}>New User? </Text>
//                                 <Text style={{ color: 'red', text:"bold", fontSize: 16, textDecorationLine: 'underline', fontWeight: 'bold' }}>Sign up</Text>
//                             </TouchableOpacity>

//                             <Text style={{ color: '#1a1a1a', fontSize: 16, marginTop: 12 }}>
//                                 ── or ──
//                             </Text>

//                             <TouchableOpacity
//                                 onPress={() => router.push("/home")}
//                                 style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}
//                             >
//                                 <Text style={{ color: '#1a1a1a', fontWeight: 'bold' }}>Be a </Text>
//                                 <Text style={{ color: 'red', text:"bold", fontSize: 16, textDecorationLine: 'underline', fontWeight: 'bold' }}>Guest User</Text>
//                             </TouchableOpacity>
//                         </View>

//                         {/* Optional image at bottom */}
//                         <Image source={entryIng} style={{ width: '100%', height: 200, resizeMode: 'contain', marginTop: 20 }} />
//                     </View>

//                     <StatusBar barStyle="dark-content" backgroundColor="#ffffff00" />
//                 </ScrollView>
//             </ImageBackground>
//         </SafeAreaView>
//     );
// };

// export default Signup;
