import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { globalStyles } from '../../../styles/GlobalStyle';
import FontLoader from '../../../../components/Spinners/FontLoader';

const PropertyDetailAddress = ({ property }) => {
    const [isFullScreen, setIsFullScreen] = useState(false);

    const toggleFullScreen = () => {
        setIsFullScreen(!isFullScreen);
    };

    return (
        <FontLoader>
            <View style={globalStyles.mainContainer}>
                <Text style={globalStyles.propertyMainTitle}>Local information</Text>
                <View style={styles.addressTextContainer}>
                    <Text style={styles.subtitle}>
                        {`${property?.addressDetails?.city}, ${property?.addressDetails?.state}, ${property?.addressDetails?.zip}`}
                    </Text>
                </View>
                <View style={isFullScreen ? styles.fullScreenMapContainer : styles.mapContainer}>
                    {property && (
                        <MapView
                            style={isFullScreen ? styles.fullScreenMap : styles.map}
                            initialRegion={{
                                latitude: parseFloat(property?.location?.latitude),
                                longitude: parseFloat(property?.location?.longitude),
                                latitudeDelta: 0.0922,
                                longitudeDelta: 0.0421,
                            }}
                        >
                            <Marker
                                coordinate={{
                                    latitude: parseFloat(property?.location?.latitude),
                                    longitude: parseFloat(property?.location?.longitude),
                                }}
                                title="Property Location"
                            />
                        </MapView>
                    )}
                    {isFullScreen && (
                        <TouchableOpacity style={styles.cancelButton} onPress={toggleFullScreen}>
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>
                    )}
                </View>
                <View>

                </View>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    subtitle: {
        fontSize: 16,
        marginBottom: 10,
        fontFamily: 'Lato_400Regular',
    },
    mapContainer: {
        height: 206,
        borderRadius: 12,
        overflow: 'hidden',
    },
    fullScreenMapContainer: {
        flex: 1,
        borderRadius: 0,
        overflow: 'hidden',
        marginBottom: 10,
    },
    map: {
        flex: 1,
    },
    fullScreenMap: {
        ...StyleSheet.absoluteFillObject,
    },
    cancelButton: {
        position: 'absolute',
        top: 20,
        right: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 5,
        paddingVertical: 10,
        paddingHorizontal: 15,
    },
    cancelButtonText: {
        fontWeight: 'bold',
    },
    addressTextContainer: {
        flexDirection: 'row',
    },
});

export default PropertyDetailAddress;
