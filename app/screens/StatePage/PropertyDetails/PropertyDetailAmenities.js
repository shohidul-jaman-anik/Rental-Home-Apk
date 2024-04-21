import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { globalStyles } from '../../../styles/GlobalStyle';
import FontLoader from '../../../../components/Spinners/FontLoader';

const PropertyDetailAmenities = ({ property }) => {
    const [showAllAmenities, setShowAllAmenities] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const amenityIcons = {
        "Swimming Pool": "pool",
        "Fitness Center": "fitness-center",
        "Balcony/Patio": "balcony",
        // "Parking Facilities": "share-location",
        // "24/7 Security": "security",
    };

    const toggleModal = () => {
        setModalVisible(!modalVisible);
    };

    return (
        <FontLoader>
            <View style={globalStyles.mainContainer}>
                <Text style={globalStyles.propertyMainTitle}>Other facilities</Text>
                <View style={styles.amenitiesContainer}>
                    {showAllAmenities
                        ? property?.amenities?.map((amenity, index) => (
                            <View key={index} style={styles.amenityItem}>
                                <Icon name={amenityIcons[amenity]} size={25} color="#000000" />
                                <Text style={styles.amenityText}>{amenity}</Text>
                            </View>
                        ))
                        : property?.amenities?.slice(0, 2).map((amenity, index) => (
                            <View key={index} style={styles.amenityItem}>
                                <Icon name={amenityIcons[amenity]} size={25} color="#000000" />
                                <Text style={styles.amenityText}>{amenity}</Text>
                            </View>
                        ))}
                </View>
                {
                    property?.amenities?.length > 2 && (
                        <TouchableOpacity style={[globalStyles.button, styles.buttonOverRide]} onPress={toggleModal}>
                            <Text style={globalStyles.buttonText}>
                                {showAllAmenities ? "Hide facilities" : `View all ${property?.amenities?.length} facilities`}
                            </Text>
                        </TouchableOpacity>
                    )
                }
                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={toggleModal}
                >
                    <View style={styles.modalContainer}>
                        <View style={styles.modalContent}>
                            <View style={styles.titleContainer}>
                                <Text style={[globalStyles.propertyMainTitle,{marginBottom:0}]}>All Facilities</Text>
                                <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
                                    <Icon name='close' size={25} color="#000000" />
                                </TouchableOpacity>
                            </View>
                            {property?.amenities?.map((amenity, index) => (
                                <View key={index} style={styles.amenityItem}>
                                    <Icon name={amenityIcons[amenity]} size={25} color="#000000" />
                                    <Text style={styles.amenityText}>{amenity}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </Modal>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    amenitiesContainer: {
        flexDirection: 'column',
        flexWrap: 'wrap',
    },
    amenityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        marginBottom: 8,
    },
    amenityText: {
        fontSize: 16,
        color: '#333333',
        marginLeft: 10,
        fontFamily: 'Lato_400Regular',
    },
    buttonOverRide: {
        marginTop: 5,
        borderRadius: 5,
        elevation: 0,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        width: '100%',
        height: '70%',
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "space-between",
        marginBottom: 10,
    },
});

export default PropertyDetailAmenities;
