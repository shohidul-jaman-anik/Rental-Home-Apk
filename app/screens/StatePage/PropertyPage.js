import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import StateHeroSection from './StateHeroSection';
import StatePropertyList from './StatePropertyList';
import Loading from '../../shared/Loading';

const PropertyPage = ({ navigation, route }) => {
    const { property, loading, error } = route.params;

    if (loading) {
        return <Loading visible={loading} />;
    }

    if (error) {
        return <Text>Error: {error.message}</Text>;
    }

    return (
        <View>
            {/* <StateHeroSection property={property} /> */}

            <ScrollView>
                {property.map((propertyItem, key) => (
                    <StatePropertyList key={propertyItem?._id} property={propertyItem} navigation={navigation} />
                ))}
            </ScrollView>
        </View>
    );
};

export default PropertyPage;
