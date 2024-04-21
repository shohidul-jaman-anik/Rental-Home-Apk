import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView, Dimensions } from 'react-native';

const CustomsCarousel = ({ images }) => {
    return (
        <ScrollView horizontal pagingEnabled>
            {images.map((image, index) => (
                <View key={index} style={styles.imageContainer}>
                    <Image source={{ uri: image }} style={styles.propertyImage} />
                </View>
            ))}
        </ScrollView>
    );
};

const windowWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    imageContainer: {
        width: windowWidth,
        alignItems: 'center',
        justifyContent: 'center',
    },
    propertyImage: {
        width: '100%',
        height: 280,
        resizeMode: 'cover',
    },
});

export default CustomsCarousel;
