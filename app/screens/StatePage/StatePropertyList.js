import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import BookmarkIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontLoader from '../../../components/Spinners/FontLoader';
import { formatNumber } from '../../shared/Utils/FormatNumber';
import { globalStyles } from '../../styles/GlobalStyle';

const StatePropertyList = ({ property, navigation }) => {
    return (
        <FontLoader>
            <TouchableOpacity onPress={() => {
                navigation.navigate('PropertyDetails', { propertyId: property?._id });
            }}
                style={[globalStyles.mainContainer, styles.statePropertyListContainer]}>
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: property?.images[0] }}
                        style={styles.image}
                    />
                    <Text style={styles.bookmark}><BookmarkIcon name="bookmark-minus-outline" size={28} color="#FFFFFF" /></Text>
                </View>
                <View style={styles.detailsContainer}>
                    <View style={styles.titlesContainer}>
                        <Text style={styles.state}>{property?.name}</Text>
                        <Text style={styles.price}>${formatNumber(property?.price)}</Text>
                    </View>
                    <View style={styles.titlesContainer}>
                        <Text style={styles.city}>{property?.addressDetails?.city}</Text>
                        <Text style={styles.month}>/month</Text>
                    </View>
                </View>
                <View>
                    {property?.peropertyDetails && (
                        <View style={styles.featureMainContainer}>
                            <View style={styles.featureContainer}>
                                <Icon name="square-foot" size={25} color="#BDC1C6" />
                                <Text style={styles.featureValue}>{property?.peropertyDetails?.squareFootage} sq ft</Text>
                            </View>
                            <View style={styles.featureContainer}>
                                <Icon name="bedroom-parent" size={20} color="#BDC1C6" />
                                <Text style={styles.featureValue}>{property?.peropertyDetails?.bedrooms} beds</Text>
                            </View>
                            <View style={styles.featureContainer}>
                                <Icon name="bathtub" size={20} color="#BDC1C6" />
                                <Text style={styles.featureValue}>{property?.peropertyDetails?.bathrooms} baths</Text>
                            </View>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    statePropertyListContainer: {
        marginHorizontal: 14,
    },
    imageContainer: {
        position: 'relative',
    },
    featureMainContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    featureContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 15,
    },
    detailsContainer: {
        paddingTop: 8,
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
    image: {
        width: '100%',
        height: 175,
        borderRadius: 12,
    },
    bookmark: {
        position: 'absolute',
        top: 15,
        right: 10,
        paddingHorizontal: 6,
        paddingVertical: 6,
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        borderRadius: 100,
    },
    featureValue: {
        fontSize: 15,
        color: "#BDC1C6",
        fontFamily: 'Lato_400Regular',
        marginLeft: 3
    },
});

export default StatePropertyList;