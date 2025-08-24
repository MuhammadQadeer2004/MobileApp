import { View, StyleSheet } from 'react-native';
import React from 'react';
import { SliderBox } from "react-native-image-slider-box";

export default function Card() {
    const images = [
        require('../assets/images/image1.png'),
        require('../assets/images/image2.png'),
        require('../assets/images/image3.png'),
        require('../assets/images/image4.png'),
        require('../assets/images/image5.png'),
    ]
    // console.log("SliderBox:", SliderBox);
    return (
        <View style={styles.container}>
            <SliderBox
                images={this.state.images}
                sliderBoxHeight={200}
                dotColor="#FFEE58"
                inactiveDotColor="#90A4AE"
                autoplay
                circleLoop
            />
        </View>
    );
}

// const styles = StyleSheet.create({
//     container: {
//         marginTop: 20,
//     },
// });
