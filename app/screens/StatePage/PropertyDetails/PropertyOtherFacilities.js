import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { globalStyles } from '../../../styles/GlobalStyle';
import FontLoader from '../../../../components/Spinners/FontLoader';

const PropertyOtherFacilities = ({ property }) => {
    const [showAllDetails, setShowAllDetails] = useState(false);

    return (
        <FontLoader>
            <View style={[globalStyles.mainContainer, { marginBottom: 80 }]}>
                <Text style={globalStyles.propertyMainTitle}>What this place Offer?</Text>
                <View>
                    <View style={styles.amenityItem}>
                        <View style={styles.square} />
                        <Text style={styles.amenityText}>Availability:{' '}</Text>
                        <Text style={styles.amenityText}>{property?.leaseTerms?.availability ? "true" : "false"}</Text>
                    </View>
                    <View style={styles.amenityItem}>
                        <View style={styles.square} />
                        <Text style={styles.amenityText}>PropertyStatus:{' '}</Text>
                        <Text style={styles.amenityText}>{property?.leaseTerms?.propertyStatus ? "Available" : "Not Available"}</Text>
                    </View>
                    <View style={styles.amenityItem}>
                        <View style={styles.square} />
                        <Text style={styles.amenityText}>Utilities Included:{' '}</Text>
                        <Text style={styles.amenityText}>{property?.leaseTerms?.utilitiesIncluded ? "true" : "false"}</Text>
                    </View>
                    <View style={styles.amenityItem}>
                        <View style={styles.square} />
                        <Text style={styles.amenityText}>Pet Friendly:{' '}</Text>
                        <Text style={styles.amenityText}>{property?.leaseTerms?.petFriendly ? "true" : "false"}</Text>
                    </View>
                    {
                        showAllDetails && (<View>
                            <View style={styles.amenityItem}>
                                <View style={styles.square} />
                                <Text style={styles.amenityText}>Deposit:{' '}</Text>
                                <Text style={styles.amenityText}>{property?.leaseTerms?.deposit}</Text>
                            </View>

                            <View style={styles.amenityItem}>
                                <View style={styles.square} />
                                <Text style={styles.amenityText}>More Featured:{' '}</Text>
                                <Text style={styles.amenityText}>{property?.featured ? "true" : "false"}</Text>
                            </View>
                            <View style={styles.amenityItem}>
                                <View style={styles.square} />
                                <Text style={styles.amenityText}>Verify Property:{' '}</Text>
                                <Text style={styles.amenityText}>{property?.verifyProperty ? "true" : "false"}</Text>
                            </View>
                            <View>
                                <View style={styles.amenityItem}>
                                    <View style={styles.square} />
                                    <Text style={styles.amenityText}>near by Attractions:{' '}</Text>
                                    <Text style={styles.amenityText}>{property?.nearbyAttractions ? "true" : "false"}</Text>
                                </View>
                                <View style={styles.nearItemContainer}>
                                    {property?.nearbyAttractions.map((near, index) => (
                                        <View key={index} style={styles.amenityItem}>
                                            <View style={styles.dot} />
                                            <Text style={styles.amenityText}>{near}</Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        </View>)
                    }
                    <TouchableOpacity style={[globalStyles.button, styles.buttonOverRide]} onPress={() => setShowAllDetails(!showAllDetails)}>
                        <Text style={globalStyles.buttonText}>{showAllDetails ? "Hide Description" : "Show all Description"}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    amenityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginBottom: 8,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: 'gray',
        marginRight: 10,
    },
    amenityText: {
        fontSize: 16,
        color: '#333333',
        fontFamily: 'Lato_400Regular',
    },
    square: {
        width: 10,
        height: 10,
        backgroundColor: 'gray',
        marginRight: 10,
    },
    nearItemContainer: {
        marginLeft: 25,
        flex: 1
    },
    buttonOverRide: {
        marginTop: 6,
        borderRadius: 5,
        elevation: 0,
    },
});

export default PropertyOtherFacilities;

