import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import registerStep from '../../../assets/images/Register.png';
import searchStep from '../../../assets/images/Search.png';
import applyStep from '../../../assets/images/Apply.png';
import signStep from '../../../assets/images/Sign.png';
import moveStep from '../../../assets/images/Move.png';

const ProcessStep = () => {
    const [scroll, setScroll] = useState(0);
    const [selectedTab, setSelectedTab] = useState(0);
    const containerRef = useRef(null);

    const handleScroll = (event) => {
        const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
        const scrollPercentage = (contentOffset.y / (contentSize.height - layoutMeasurement.height)) * 100;
        setScroll(Math.ceil(scrollPercentage));
    };

    const handleTabClick = (key) => {
        setSelectedTab(key === selectedTab ? null : key);
        if (containerRef.current) {
            containerRef.current.scrollTo({
                y: key * 500,
                animated: true,
            });
        }
    };

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollToEnd({ animated: true });
        }
    }, []);

    const stepsData = [
        {
            styles: { backgroundColor: 'black', color: 'white' },
            image: registerStep,
            title: "Register",
            step: "01",
            dic: "Register a new account and create your user profile.",
        },
        {
            styles: { backgroundColor: 'white', color: 'black' },
            image: searchStep,
            title: "Search",
            step: "02",
            dic: "Search for homes to rent in the United States of America.",
        },
        {
            styles: { backgroundColor: 'black', color: 'white' },
            image: applyStep,
            title: "Apply",
            step: "03",
            dic: "Apply for the lease on the platform with the landlord.",
        },
        {
            styles: { backgroundColor: 'white', color: 'black' },
            image: signStep,
            title: "Sign",
            step: "04",
            dic: "Digitally sign an agreement with the landlord for the lease.",
        },
        {
            styles: { backgroundColor: 'black', color: 'white' },
            image: moveStep,
            title: "Move",
            step: "05",
            dic: "Move in to your new rental and call this place your home.",
        },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: "#F7F7F7", paddingTop: 25, paddingBottom: 35, paddingHorizontal: 12, }}>
            <Text style={{ fontSize: 28, paddingBottom: 18, textAlign: 'center', fontWeight: 'bold', color: '#18181B' }}>
                How It Works
            </Text>
            <View style={{ flexDirection: 'row', marginBottom: 15, }}>
                {stepsData.map((e, key) => (
                    <TouchableOpacity
                        key={key}
                        style={{
                            paddingHorizontal: 10,
                            marginLeft:"auto",
                            marginRight:"auto",
                            paddingVertical: 10,
                            backgroundColor: selectedTab === key ? 'black' : 'white',
                            borderWidth: 1,
                            borderColor: '#ccc',
                            borderTopLeftRadius: key === 0 ? 5 : 0,
                            borderBottomLeftRadius: key === 0 ? 5 : 0,
                            borderTopRightRadius: key === stepsData.length - 1 ? 5 : 0,
                            borderBottomRightRadius: key === stepsData.length - 1 ? 5 : 0,
                            shadowColor: '#000',
                            shadowOffset: {
                                width: 0,
                                height: 2,
                            },
                            shadowOpacity: 0.25,
                            shadowRadius: 3.84,
                            elevation: 5,
                        }}
                        onPress={() => setSelectedTab(key)}
                    >
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: selectedTab === key ? 'white' : 'black', }}>
                            {e.title}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
            <ScrollView
                ref={containerRef}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
            >
                {stepsData.map((e, key) => (
                    <React.Fragment key={key}>
                        {selectedTab === key && (
                            <View
                                style={{
                                    flexDirection: 'row',
                                    paddingVertical: 25,
                                    paddingRight: 5,
                                    ...e.styles,
                                    borderWidth: 1,
                                    borderColor: '#ccc',
                                    borderRadius:10
                                }}
                            >
                                <TouchableOpacity
                                    style={{
                                        width: 35,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        borderBottomWidth: 1,
                                        paddingBottom: 16,
                                        borderColor: '#ccc',
                                    }}
                                    onPress={() => handleTabClick(key)}
                                >
                                    <Text style={{ fontSize: 20, fontWeight: 'bold', transform: [{ rotate: '-90deg' }], textAlign: 'center', width: 200, color: e.styles.color, textTransform: 'uppercase', }}>
                                        {e.title}
                                    </Text>
                                </TouchableOpacity>
                                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: "row" }}>
                                    <Image
                                        source={e.image}
                                        style={{ width: 100, height: 100, marginRight:10 }}
                                    />
                                    <View style={{ flex: 1 }}>
                                        <Text style={{ color: e.styles.color, fontSize: 18 }}>Step #{e.step}</Text>
                                        <Text style={{ fontSize: 28, marginTop: 2, color: e.styles.color, fontWeight: "bold", textTransform: 'uppercase', }}>{e.title}</Text>
                                        <Text style={{ fontSize: 15, marginTop: 4, opacity: 0.8, color: e.styles.color, fontWeight: "bold", }}>{e.dic}</Text>
                                    </View>
                                </View>
                            </View>
                        )}
                    </React.Fragment>
                ))}
            </ScrollView>
        </View>
    );

};

export default ProcessStep;
