import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, Dimensions } from 'react-native';

const CustomAutoPaginationCarousel = ({ images }) => {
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
        <View style={styles.container}>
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
                    <View key={index} style={styles.imageContainer}>
                        <Image source={{ uri: image }} style={styles.image} />
                    </View>
                ))}
            </ScrollView>
            <View style={styles.indicatorContainer}>
                <Text style={styles.indicatorText}>
                    {currentPage + 1}/{images.length}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    imageContainer: {
        width: Dimensions.get('window').width,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: '100%',
        height: 200,
        resizeMode: 'cover',
    },
    indicatorContainer: {
        position: 'absolute',
        bottom: 20,
        marginLeft:20,
        // backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 20,
    },
    indicatorText: {
        color: 'white',
        fontSize: 16,
    },
});

export default CustomAutoPaginationCarousel;
