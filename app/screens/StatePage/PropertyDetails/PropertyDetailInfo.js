import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import HandIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { globalStyles } from '../../../styles/GlobalStyle';
import { formatNumber } from '../../../shared/Utils/FormatNumber';
import FontLoader from '../../../../components/Spinners/FontLoader';

const PropertyDetailInfo = ({ property }) => {
    const { bedrooms, bathrooms, yearBuilt, squareFootage } = property.peropertyDetails;
    const [showAllDetails, setShowAllDetails] = useState(false);

    const data = [
        {
            title: "beds",
            subtext: bedrooms ?? '-----',
            icon: <Icon name="bedroom-parent" size={22} color="#000000" />,
        },
        {
            title: "baths",
            subtext: bathrooms ?? '-----',
            icon: <Icon name="bathtub" size={22} color="#000000" />,
        },
        {
            title: "Sqft",
            subtext: squareFootage ?? '-----',
            icon: <Icon name="square-foot" size={22} color="#000000" />,
        },
        {
            title: "For rent",
            icon: <HandIcon name="hand-coin" size={22} color="#000000" />,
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
                <View style={styles.propertyContainer}>
                    {data.map((e, key) => (
                        <View key={key} style={styles.propertyItem}>
                            <View>
                                <Text style={styles.iconContainer}>
                                    {e?.icon}
                                </Text>
                            </View>
                            <View style={styles.propertyTitleFlex}>
                                <Text style={styles.subtext}>{e?.subtext}</Text>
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
        marginTop: 14,
    },
    titlesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    state: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 2,
        fontFamily: 'Lato_400Regular',
    },
    price: {
        fontSize: 23,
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
    propertyItem: {
        flexDirection: 'column',
        width: 70,
        height: "auto",
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        borderColor: '#F1F1FF',
        borderWidth: 1.5,
        borderRadius: 10,
        padding: 10,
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
    subtext: {
        fontSize: 12,
        color: '#000000',
        marginRight: 2,
        fontFamily: 'Lato_700Bold',
    },
});

export default PropertyDetailInfo;
