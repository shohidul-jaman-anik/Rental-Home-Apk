import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import HandIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import FontLoader from '../../../components/Spinners/FontLoader';

const PropertyFilter = () => {
    const data = [
        {
            title: "House",
            icon: <Icon name="bedroom-parent" size={22} color="#000000" />,
        },
        {
            title: "Apart",
            icon: <Icon name="bathtub" size={22} color="#000000" />,
        },
        {
            title: "Sqft",
            icon: <Icon name="square-foot" size={22} color="#000000" />,
        },
        {
            title: "For rent",
            icon: <HandIcon name="hand-coin" size={22} color="#000000" />,
        },
    ];

    return (
        <FontLoader>
            <View>
                <View style={styles.propertyContainer}>
                    {data.map((e, key) => (
                        <View key={key} style={styles.propertyItem}>
                            <View>
                                <Text style={styles.iconContainer}>
                                    {e?.icon}
                                </Text>
                            </View>
                            <View style={styles.propertyTitleFlex}>
                                <Text style={styles.propertyTitle}>{e?.title}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </View>
        </FontLoader>

    );
};

const styles = StyleSheet.create({
    propertyContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginVertical: 14,
        marginHorizontal:14
    },
    propertyItem: {
        flexDirection: 'column',
        width: 75,
        height: "auto",
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        borderColor: '#F1F1FF',
        borderWidth: 1.5,
        borderRadius: 10,
        padding: 14,
    },
    propertyTitleFlex: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconContainer: {
        height: 30,
        width: 30,
    },
    propertyTitle: {
        fontSize: 12,
        color: '#000000',
        fontFamily: 'Lato_700Bold',
    },
});

export default PropertyFilter;
