import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Animated, ImageBackground, FlatList } from 'react-native';
import { statusData } from '../../../constants/inputData';
import SearchBar from '../../shared/Form/SearchBar';

const HeroSection = () => {
    const [firstHalfIndex, setFirstHalfIndex] = useState(0);
    const [secondHalfIndex, setSecondHalfIndex] = useState(0);

    useEffect(() => {
        // Automatic sliding for first half (right to left)
        const firstHalfTimer = setInterval(() => {
            setFirstHalfIndex((prevIndex) => (prevIndex + 1) % firstHalf.length);
        }, 3000); // Adjust the interval as needed

        // Automatic sliding for second half (left to right)
        const secondHalfTimer = setInterval(() => {
            setSecondHalfIndex((prevIndex) => (prevIndex - 1 + secondHalf.length) % secondHalf.length);
        }, 3000); // Adjust the interval as needed

        return () => {
            clearInterval(firstHalfTimer);
            clearInterval(secondHalfTimer);
        };
    }, []);

    // Splitting statusData into two halves
    const firstHalf = statusData.slice(0, Math.ceil(statusData.length / 2));
    const secondHalf = statusData.slice(Math.ceil(statusData.length / 2));

    const renderCarouselItem = ({ item }) => (
        <View style={styles.statusItem}>
            <Image source={item.image} style={styles.statusImage} />
            <Text style={styles.statusText}>{item.text}</Text>
        </View>
    );

    return (
        <View>
            <ImageBackground
                source={require('../../../assets/images/bannerImg.png')}
                style={styles.bannerContainer}
                imageStyle={{ resizeMode: 'cover' }}
            >
                {/* <View style={styles.textContainer}>
                    <Text style={styles.title}>THE BEST PLACE TO RENT A HOME</Text>
                    <Text style={styles.subtitle}>SEARCH FOR MONTHLY RENTALS IN THE UNITED STATES OF AMERICA</Text>
                </View> */}
                <SearchBar />
            </ImageBackground>

            {/* <View>
                <FlatList
                    data={firstHalf}
                    horizontal
                    inverted
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={renderCarouselItem}
                    getItemLayout={(data, index) => ({ length: 100, offset: 100 * index, index })}
                    initialScrollIndex={firstHalfIndex}
                    pagingEnabled
                    onScrollToIndexFailed={() => { }}
                />
                <FlatList
                    data={secondHalf}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={renderCarouselItem}
                    getItemLayout={(data, index) => ({ length: 100, offset: 100 * index, index })}
                    initialScrollIndex={secondHalfIndex}
                    pagingEnabled
                    onScrollToIndexFailed={() => { }}
                />
            </View> */}
        </View>
    );
};

const styles = StyleSheet.create({
    bannerContainer: {
        width: '100%',
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.8)'
    },
    textContainer: {
        paddingBottom: 15,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 15,
    },
    statusContainer: {
        flexDirection: 'row',
    },
    title: {
        textAlign: 'center',
        fontSize: 28,
        marginBottom: 8,
        color: 'white',
        fontWeight: 'bold',
        paddingHorizontal: 13,
        textTransform: 'uppercase',
    },
    subtitle: {
        textAlign: 'center',
        fontSize: 18,
        marginBottom: 16,
        color: 'white',
        textTransform: 'uppercase',
    },
    statusItem: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 6,
    },
    statusImage: {
        width: 90,
        height: 80,
        resizeMode: 'contain',
    },
    statusText: {
        textAlign: 'center',
        overflow: 'hidden',
        color: 'black',
    },
});

export default HeroSection;