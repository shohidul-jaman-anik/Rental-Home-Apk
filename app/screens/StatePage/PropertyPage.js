import React from 'react';
import { View, Text, ScrollView, ImageBackground, StyleSheet, Image } from 'react-native';
import StateHeroSection from './StateHeroSection';
import StatePropertyList from './StatePropertyList';
import Loading from '../../shared/Loading';
import SearchBar from '../../shared/Form/SearchBar';
import PropertyTab from './PropertyTab';
import PropertyFilter from './PropertyFilter';

const PropertyPage = ({ navigation, route }) => {
    const { property, state, loading, error } = route.params;

    if (loading) {
        return <Loading visible={loading} />;
    }

    if (error) {
        return <Text>Error: {error.message}</Text>;
    }

    return (
        <View style={{ flex: 1 }}>
            {/* <StateHeroSection property={property} /> */}

            <ScrollView showsVerticalScrollIndicator={false}>
                <ImageBackground source={require('../../../assets/images/bannerImg.png')} style={styles.bannerContainer}
                    imageStyle={{ resizeMode: 'cover' }}>
                    {/* <View style={styles.flagContainer}>
                        <Image
                            source={state?.image}
                            style={styles.stateImage}
                        />
                        <View style={styles.textContainer}>
                            <Text style={styles.title}>SEARCH FOR MONTHLY RENTALS IN THE STATE OF {state?.text}</Text>
                        </View>
                    </View> */}
                    <SearchBar />
                </ImageBackground>
                <PropertyFilter />
                <PropertyTab />
                <View>
                    {property.map((propertyItem, key) => (
                        <StatePropertyList key={propertyItem?._id} property={propertyItem} navigation={navigation} />
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    // bannerContainer: {
    //     width: '100%',
    //     paddingVertical: 30,
    //     marginBottom: 35,
    //     overflow: 'hidden',
    //     justifyContent: 'center',
    //     alignItems: 'center',
    // },
    bannerContainer: {
        width: '100%',
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        backgroundColor: 'rgba(255, 255, 255, 0.8)'
    },
    flagContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        paddingBottom: 20,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 15
    },
    title: {
        textAlign: 'center',
        fontSize: 22,
        marginVertical: 10,
        color: "white",
        fontWeight: "bold",
        textTransform: 'uppercase'
    },
    stateImage: {
        width: 100,
        height: 100,
        resizeMode: 'cover',
    },
});

export default PropertyPage;
