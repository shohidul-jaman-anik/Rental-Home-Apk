import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Animated, Dimensions } from 'react-native';
// import SearchBar from '../form/SearchBar';
// import HomeNavbar from './HomeNavbar';
// import { Container } from './Container';
import banner8 from '../../../assets/images/Rental-Home-White.png';
// import { banner8, banner9 } from '../../../assets/images';
import { statusData } from '../../../constants/inputData';
import { globalStyles } from '../../styles/GlobalStyle';
// import FontLoader from '../../../components/Spinners/FontLoader';

const HeroSection = () => {
    // Splitting statusData into two halves
    const firstHalf = statusData.slice(0, Math.ceil(statusData.length / 2));
    const secondHalf = statusData.slice(Math.ceil(statusData.length / 2));

    const scrollX1 = useRef(new Animated.Value(0)).current;
    const scrollX2 = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const interval1 = setInterval(() => {
            Animated.timing(scrollX1, {
                toValue: scrollX1._value + 300,
                duration: 1000,
                useNativeDriver: false
            }).start();
        }, 2000);

        const interval2 = setInterval(() => {
            Animated.timing(scrollX2, {
                toValue: scrollX2._value - 300,
                duration: 1000,
                useNativeDriver: false
            }).start();
        }, 2000);

        return () => {
            clearInterval(interval1);
            clearInterval(interval2);
        };
    }, [scrollX1, scrollX2]);

    return (
        <View style={[globalStyles.BlackSection]}>
            <View style={[globalStyles.container, styles.heroContainer]}>
                {/* <FontLoader> */}
                    <Text style={globalStyles.title}>THE BEST PLACE TO RENT A HOME</Text>
                    <Text style={globalStyles.subtitle}>SEARCH FOR MONTHLY RENTALS IN THE UNITED STATES OF AMERICA</Text>
                    {/* <SearchBar /> */}
                {/* </FontLoader> */}
            </View>

            {/* <View>
                <Image
                    source={banner8}
                    style={styles.backgroundImage}
                />
                <View style={styles.statusContainer}>
                    {firstHalf.map((e, key) => (
                        <View key={key} style={styles.statusItem}>
                            <Image
                                source={e?.image}
                                style={styles.statusImage}
                            />
                            <Text style={styles.statusText}>{e?.text}</Text>
                        </View>
                    ))}
                </View>
                <View style={styles.statusContainer}>
                    {secondHalf.map((e, key) => (
                        <View key={key} style={styles.statusItem}>
                            <Image
                                source={e.image}
                                style={styles.statusImage}
                            />
                            <Text style={styles.statusText}>{e.text}</Text>
                        </View>
                    ))}
                </View>
            </View> */}

            <View>
                {/* <Image source={banner8} style={styles.backgroundImage} /> */}
                <Animated.ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    scrollEventThrottle={16}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX1 } } }],
                        { useNativeDriver: false }
                    )}
                >
                    {firstHalf.map((item, index) => (
                        <View key={index} style={styles.statusItem}>
                            <Image source={item.image} style={styles.statusImage} />
                            <Text style={styles.statusText}>{item.text}</Text>
                        </View>
                    ))}
                </Animated.ScrollView>
                <Animated.ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    scrollEventThrottle={16}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX2 } } }],
                        { useNativeDriver: false }
                    )}
                >
                    {secondHalf.map((item, index) => (
                        <View key={index} style={styles.statusItem}>
                            <Image source={item.image} style={styles.statusImage} />
                            <Text style={styles.statusText}>{item.text}</Text>
                            {/* <FontLoader>
                            </FontLoader> */}
                        </View>
                    ))}
                </Animated.ScrollView>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    heroContainer: {
        paddingHorizontal: 35,
    },
    backgroundImage: {
        flex: 1,
        justifyContent: 'center',
    },
    // statusContainer: {
    //     flexDirection: 'row',
    //     zIndex: 50,
    //     paddingHorizontal: 40,
    // },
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
        color: "white",
        // fontFamily:"inter-regular"
    },
});

export default HeroSection;