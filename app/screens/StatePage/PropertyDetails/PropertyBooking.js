import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import FontLoader from '../../../../components/Spinners/FontLoader';
import { formatNumber } from '../../../shared/Utils/FormatNumber';

const PropertyBooking = ({ property }) => {
    return (
        <FontLoader>
            <View style={styles.bookingContainer}>
                <View style={styles.leftContent}>
                    <Text style={styles.leftText}>${formatNumber(property?.price)}</Text>
                    <Text style={styles.rightText}>/month</Text>
                </View>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    bookingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 2,
    },
    leftContent: {
        marginRight: 'auto',
    },
    leftText: {
        fontSize: 20,
        fontFamily: 'Lato_700Bold',
        color: '#000000',
    },
    button: {
        flex: 1,
        backgroundColor: '#000000',
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 12,
        marginLeft: 40,
    },
    buttonText: {
        fontSize: 16,
        fontFamily: 'Lato_700Bold',
        color: '#ffffff',
        textAlign: "center"
    },
    rightText: {
        fontSize: 14,
        color: '#BDC1C6',
    },
});

export default PropertyBooking;
