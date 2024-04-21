import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, Dimensions } from 'react-native';

const CustomAutoCarousel = ({ images }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const scrollViewRef = useRef();

    useEffect(() => {
        const interval = setInterval(() => {
            const nextPage = (currentPage + 1) % images.length;
            setCurrentPage(nextPage);
            scrollViewRef.current.scrollTo({
                animated: true,
                x: nextPage * windowWidth,
                y: 0,
            });
        }, 3000);

        return () => clearInterval(interval);
    }, [currentPage, images.length]);

    const windowWidth = Dimensions.get('window').width;

    return (
        <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
                const contentOffsetX = event.nativeEvent.contentOffset.x;
                const currentPage = Math.round(contentOffsetX / windowWidth);
                setCurrentPage(currentPage);
            }}
        >
            {images.map((image, index) => (
                <View key={index} style={styles.CustomCarouselImageContainer}>
                    <Image source={{ uri: image }} style={styles.propertyImage} />
                </View>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    CustomCarouselImageContainer: {
        width: Dimensions.get('window').width,
        alignItems: 'center',
        justifyContent: 'center',
    },
    propertyImage: {
        width: '100%',
        height: 280,
        resizeMode: 'cover',
    },
});

export default CustomAutoCarousel;





