import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

function GuestPickerComponent({ selectedNumber,setselectedNumber}) {
  const decrement = ()=>{
    if(selectedNumber > 1)
    setselectedNumber(selectedNumber - 1 )
  };
  
  const increment = ()=>{ if (selectedNumber < 12) setselectedNumber(selectedNumber + 1)
  };
  return (
   <View className='flex flex-row items-center rounded-lg text-white text-base'>
    <TouchableOpacity onPress={decrement} className='rounded' >
      <Text className='text-white text-lg border border-[#f49b33] rounded-l-lg px-3 ' >-</Text>
    </TouchableOpacity>
    <Text className='px-3 text-white bg-[#474747] text-lg '> 
      {selectedNumber}
    </Text>
    <TouchableOpacity onPress={increment} className='rounded' >
      <Text className='text-white text-lg border border-[#f49b33] rounded-r-lg px-2 '> + </Text>
    </TouchableOpacity>
   </View>
  )
}

export default GuestPickerComponent
