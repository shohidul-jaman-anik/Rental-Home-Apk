import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import FavoritesIcon from 'react-native-vector-icons/MaterialIcons';

const StatePropertyList = ({ property, navigation }) => {
    return (
        <TouchableOpacity onPress={() => {
            navigation.navigate('PropertyDetails', { propertyId: property?._id });
        }}
            style={styles.statePropertyListContainer}>
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: property?.images[0] }}
                    style={styles.image}
                />
                <Text style={styles.price}>${property?.price}</Text>
                <Text style={styles.favorite}><FavoritesIcon name="favorite" size={25} color="#FFFFFF" /></Text>
            </View>
            <View style={styles.detailsContainer}>
                <Text style={styles.state}>{property?.name}</Text>
                <Text style={styles.city}>{property?.addressDetails?.city}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    statePropertyListContainer: {
        borderRadius: 10,
        margin: 15,
    },
    imageContainer: {
        position: 'relative',
    },
    image: {
        width: '100%',
        height: 280,
        borderRadius: 10,
    },
    price: {
        position: 'absolute',
        top: 15,
        left: 10,
        backgroundColor: '#FFFFFF',
        color: '#11181C',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 10,
        fontSize: 18,
        fontWeight: 'bold',
    },
    favorite: {
        position: 'absolute',
        top: 15,
        right: 10,
        paddingHorizontal: 12,
        paddingVertical: 5,
    },
    detailsContainer: {
        paddingTop: 10,
    },
    state: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    city: {
        fontSize: 15,
        marginBottom: 5,
    },
});

export default StatePropertyList;