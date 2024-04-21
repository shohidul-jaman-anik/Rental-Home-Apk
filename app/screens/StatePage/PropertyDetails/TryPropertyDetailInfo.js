import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { globalStyles } from '../../../styles/GlobalStyle';
import { formatNumber } from '../../../shared/Utils/FormatNumber';
import FontLoader from '../../../../components/Spinners/FontLoader';

const TryPropertyDetailInfo = ({ property }) => {
    const { bedrooms, bathrooms, yearBuilt, squareFootage } = property.peropertyDetails;
    const [showAllDetails, setShowAllDetails] = useState(false);

    const data = [
        {
            title: "Bedroom",
            subtext: bedrooms ?? '-----',
            icon: <Icon name="bedroom-parent" size={25} color="gray" />,
        },
        {
            title: "Bath",
            subtext: bathrooms ?? '-----',
            icon: <Icon name="bathtub" size={25} color="gray" />,
        },
        {
            title: "Year Built",
            subtext: yearBuilt ?? '-----',
            icon: <Icon name="assignment-turned-in" size={25} color="gray" />,
        },
        {
            title: "Sqft",
            subtext: squareFootage ?? '-----',
            icon: <Icon name="square-foot" size={25} color="gray" />,
        },
        {
            title: "Property",
            subtext: property?.propertyType ?? '-----',
            icon: <Icon name="home-work" size={25} color="gray" />,
        },
    ];

    return (
        <FontLoader>
            <View style={globalStyles.mainContainer}>
                <View style={styles.titlesContainer}>
                    <Text style={styles.state}>{property?.name}</Text>
                    <Text style={styles.price}>${formatNumber(property?.price)}</Text>
                </View>
                <View style={styles.titlesContainer}>
                    <Text style={styles.city}>{property?.addressDetails?.city}</Text>
                    <Text style={styles.month}>/month</Text>
                </View>
            </View>
            <View style={styles.PropertyInfoContainer}>
                <Text style={styles.title}>Property Detail</Text>
                <View style={styles.propertyContainer}>
                    {showAllDetails
                        ? data.map((e, key) => (
                            <View key={key} style={styles.propertyItem}>
                                <View style={styles.iconContainer}>
                                    {e?.icon}
                                </View>
                                <View style={styles.textContainer}>
                                    <Text style={styles.propertyTitle}>{e?.title}</Text>
                                    <Text style={styles.subtext}>{e?.subtext}</Text>
                                </View>
                            </View>
                        ))
                        : data.slice(0, 4).map((e, key) => (
                            <View key={key} style={styles.propertyItem}>
                                <View style={styles.iconContainer}>
                                    {e?.icon}
                                </View>
                                <View style={styles.textContainer}>
                                    <Text style={styles.propertyTitle}>{e?.title}</Text>
                                    <Text style={styles.subtext}>{e?.subtext}</Text>
                                </View>
                            </View>
                        ))}
                </View>
                {
                    data?.length > 4 && (<TouchableOpacity style={[globalStyles.button, styles.buttonOverRide]} onPress={() => setShowAllDetails(!showAllDetails)}>
                        <Text style={globalStyles.buttonText}>{showAllDetails ? "Hide all Details" : `Show all ${data?.length} Details`}</Text>
                    </TouchableOpacity>)
                }
            </View>
        </FontLoader>

    );
};

const styles = StyleSheet.create({
    PropertyInfoContainer: {
        marginTop: 20,
        padding: 15,
        backgroundColor: '#ffffff',
        borderRadius: 20,
    },
    titlesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    state: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 2,
        fontFamily: 'Lato_400Regular',
    },
    price: {
        fontSize: 22,
        fontFamily: 'Lato_700Bold',
    },
    city: {
        fontSize: 15,
        color: "#BDC1C6",
        fontFamily: 'Lato_400Regular',
    },
    month: {
        fontSize: 17,
        fontFamily: 'Lato_400Regular',
        color: "#BDC1C6",
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333333',
        marginBottom: 20,
    },
    propertyContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    propertyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        width: '48%',
    },
    iconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 25,
        borderColor: '#cccccc',
        borderWidth: 1,
        height: 50,
        width: 50,
    },
    textContainer: {
        flex: 1,
        marginLeft: 10
    },
    propertyTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333333',
    },
    subtext: {
        fontSize: 15,
        color: '#333333',
    },
    buttonOverRide: {
        marginTop: 5,
        padding: 3,
        borderRadius: 5
    },
});

export default TryPropertyDetailInfo;
