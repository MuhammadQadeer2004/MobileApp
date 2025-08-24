import { View, Text, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/config/firebaseConfig';
import { Modal } from 'react-native';
import { Formik } from 'formik';
import validationSchema from '@/utils/guestFormSchema';
import { TextInput } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const FindSlots = ({ date, selectedNumber, slots, selectedSlot, setSelectedSlot, restaurant,
}) => {
    const [slotsVisible, setSlotsVisible] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [fromVisible, setFromVisible] = useState(false);

    const handlePress = () => {
        setSlotsVisible(!slotsVisible);
    };
    const handleBooking = async () => {
        const guestStatus = await AsyncStorage.getItem("isGuest");
        const userEmail = await AsyncStorage.getItem("userEmail");
        if (userEmail) {
            try {
                await addDoc(collection(db, "booking"), {
                    email: userEmail,
                    slot: selectedSlot,
                    date: date.toISOString(),
                    guest: selectedNumber,
                    restaurant: restaurant,
                });
                alert("Booking successfully Done!");
            } catch (error) {
                console.log(error);
            }
        }
        else if (guestStatus === "true") {
            setModalVisible(true);
            setFromVisible(true);
        }
    };
    const handleCloseModal = () => {
        setFromVisible(false);
    }

    const handleSlotPress = (slot) => {
        if (selectedSlot === slot) {
            setSelectedSlot(null);
        } else {
            setSelectedSlot(slot);  // correct
        }

    };
    const handleFromSubmit = async (values) => {try {
                await addDoc(collection(db, "booking"), {
                   ...values,
                    slot: selectedSlot,
                    date: date.toISOString(),
                    guest: selectedNumber,
                    restaurant: restaurant,
                });
                alert("Booking successfully Done!");
                setModalVisible(false)
            } catch (error) {
                console.log(error);
            }}
    return (
        <View className='flex-1'>
            <View className={`flex ${selectedSlot != null && "flex-row"}`}>
                <View className={`flex ${selectedSlot != null && "flex-1"}`} >
                    <TouchableOpacity onPress={handlePress}>
                        <Text className='text-center text-lg font-semibold bg-[#f49b33] p-2 my-3 mx-2 rounded-lg '> Find Slot </Text>
                    </TouchableOpacity>
                </View>
                {selectedSlot != null && (
                    <View className='flex-1'>
                        <TouchableOpacity onPress={handleBooking} >
                            <Text className='text-center text-white text-lg font-semibold bg-[#f49b33] p-2 my-3 mx-2 rounded-lg '>Book Slot</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
            {slotsVisible && (
                <View className="flex-wrap flex-row mx-2 p-2 bg-[#474747] rounded-lg " >
                    {slots.map((slot, index) => (
                        <TouchableOpacity
                            key={index}
                            className={`m-2 p-4 bg-[#f49b33] rounded-lg items-center justify-center ${selectedSlot && selectedSlot !== slot ? "opacity-50" : "opacity-100"
                                }`}
                            onPress={() => handleSlotPress(slot)}
                            disabled={
                                selectedSlot == slot || selectedSlot == null ? false : true}>
                            <Text className="text-white font-bold">{slot}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )};
            <Modal visible={modalVisible}
                transparent={true}
                animationType="slide"
                style={{
                    flex: 1,
                    justifyContent: "flex-end",
                    margin: 0,
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20,
                }}>
                <View className="flex-1 bg-[#00000080] justify-end">
                    <View className="bg-[#474747] mx-4 rounded-t-lg p-4 pb-6">
                        {fromVisible && (
                            <Formik
                                initialValues={{ fullName: "", phoneNumber: "" }}
                                validationSchema={validationSchema}
                                onSubmit={handleFromSubmit}>
                                {({
                                    handleChange, handleBlur, handleSubmit, values, errors, touched, }) => (
                                    <View className='w-full'>
                                        <View>
                                            <Ionicons
                                                name="close-sharp"
                                                size={30}
                                                color={"#f49b33"}
                                                onPress={handleCloseModal} />
                                        </View>
                                        <Text className='text-[#f49b33] mt-4 mb-2 '> Name</Text>
                                        <TextInput
                                            className='m-h-10 border text-white border-white text-lg rounded px-2 '
                                            onChangeText={handleChange("fullName")}
                                            value={values.fullName}
                                            onBlur={handleBlur("fullName")}
                                        />
                                        {touched.fullName && errors.fullName && (
                                            <Text className="text-red-500 text-xs mb-2 ">{errors.fullName} </Text>
                                        )}
                                        <Text className='text-[#f49b33] mt-4 mb-2 '> Phone Number</Text>
                                        <TextInput
                                            className='m-h-10 text-lg border text-white border-white rounded px-2 '
                                            onChangeText={handleChange("phoneNumber")}
                                            value={values.phoneNumber}
                                            onBlur={handleBlur("phoneNumber")}
                                        />
                                        {touched.phoneNumber && errors.phoneNumber && (<Text className="text-red-500 text-xs mb-2">{errors.phoneNumber} </Text>
                                        )}
                                        <TouchableOpacity
                                            onPress={handleSubmit}
                                            className="p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10 ">
                                            <Text className="text-xl  font-semibold text-center"> Submit </Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </Formik>
                        )}
                    </View>

                </View>
            </Modal>

        </View>
    );
};

export default FindSlots;