import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';
import useFetchSingleProperty from '../../../shared/hooks/useFetchSingleProperty';
import Loading from '../../../shared/Loading';
import ThreeDotIcon from 'react-native-vector-icons/Entypo';
import BookmarkIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import PropertyDetailInfo from './PropertyDetailInfo';
import PropertyDescription from './PropertyDescription';
import PropertyDetailAddress from './PropertyDetailAddress';
import PropertyDetailAmenities from './PropertyDetailAmenities';
import PropertyDetailReviews from './PropertyDetailReviews';
import SendRequirement from './SendRequirement';
import CustomAutoPaginationCarousel from '../../../shared/Carousel/CustomAutoPaginationCarousel';
import PropertyOtherFacilities from './PropertyOtherFacilities';
import TryPropertyDetailInfo from './TryPropertyDetailInfo';
import PropertyOwnerContact from './PropertyOwnerContact';
import PropertyBooking from './PropertyBooking';

const PropertyDetails = ({ navigation, route }) => {
    const { propertyId } = route.params;
    const { property, loading, error } = useFetchSingleProperty(propertyId);

    if (loading) {
        return <Loading visible={loading} />;
    }

    if (error) {
        return <Text>Error: {error.message}</Text>;
    }

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
                <View style={styles.imageContainer}>
                    <CustomAutoPaginationCarousel images={property?.images} />
                    <Text style={styles.bookmark}><BookmarkIcon name="bookmark-minus-outline" size={20} color="#FFFFFF" /></Text>
                    <Text style={styles.threeDot}><ThreeDotIcon name="dots-three-vertical" size={20} color="#FFFFFF" /></Text>
                </View>
                <View style={styles.PropertyDetailsSubContainer}>
                    <PropertyDetailInfo property={property} />
                    <PropertyDescription property={property} />
                    <PropertyDetailAmenities property={property} />
                    <PropertyDetailAddress property={property} />
                    <PropertyOwnerContact property={property} navigation={navigation} />
                    <PropertyDetailReviews navigation={navigation} />
                    <PropertyOtherFacilities property={property} />
                    {/* <SendRequirement navigation={navigation} /> */}
                </View>
            </ScrollView>
            <View style={styles.bookingContainer}>
                <PropertyBooking property={property} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    PropertyDetailsContainer: {
        height: "100%",
    },
    scrollContainer: {
        flexGrow: 1,
    },
    bookingContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    PropertyDetailsSubContainer: {
        margin: 14,
    },
    imageContainer: {
        position: 'relative',
    },
    threeDot: {
        position: 'absolute',
        top: 15,
        right: 10,
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        color: '#11181C',
        paddingHorizontal: 5,
        paddingVertical: 5,
        borderRadius: 100,
        marginTop: 20
    },
    bookmark: {
        position: 'absolute',
        top: 15,
        right: 50,
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        color: '#11181C',
        paddingHorizontal: 5,
        paddingVertical: 5,
        borderRadius: 100,
        marginTop: 20
    },
    propertyName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333333',
    },
});

export default PropertyDetails;
