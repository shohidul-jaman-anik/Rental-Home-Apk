import React from 'react';
import { View, Text } from 'react-native';
import useFetchSingleProperty from '../../../shared/hooks/useFetchSingleProperty';
import Loading from '../../../shared/Loading';

const PropertyDetails = ({ route }) => {
    const { propertyId } = route.params;
    const { property, loading, error } = useFetchSingleProperty(propertyId);

    if (loading) {
        return <Loading visible={loading} />;
    }

    if (error) {
        return <Text>Error: {error.message}</Text>;
    }

    return (
        <View>
            <Text>{property?.name}</Text>
        </View>
    );
};

export default PropertyDetails;
