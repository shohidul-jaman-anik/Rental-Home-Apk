import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { globalStyles } from '../../../styles/GlobalStyle';
import FontLoader from '../../../../components/Spinners/FontLoader';

const PropertyDescription = ({ property }) => {
    const [expend, setExpend] = useState(false);
    const [showAllDetails, setShowAllDetails] = useState(false);

    const toggleExpend = () => {
        setExpend(!expend);
    };

    return (
        <FontLoader>
            <View style={globalStyles.mainContainer}>
                <Text style={globalStyles.propertyMainTitle}>Overview</Text>
                <Text onPress={toggleExpend}>
                    {expend ? (
                        <>
                            <Text style={styles.description}>{property?.peropertyDetails?.details}</Text>{'  '}
                            <Text style={styles.seeLess}>Read less</Text>
                        </>
                    ) : (
                        <>
                                <Text style={styles.description}>{`${property?.peropertyDetails?.details.slice(0, 250)}...`}</Text>{'  '}
                            <Text style={styles.seeMore}>Read more</Text>
                        </>
                    )}
                </Text>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    description: {
        fontSize: 16,
        lineHeight: 20,
        color: '#9AA0A6',
        fontFamily: 'Lato_400Regular',
    },
    seeMore: {
        color: '#000000',
        textDecorationLine: 'underline',
        fontFamily: 'Lato_700Bold',
        
    },
    seeLess: {
        color: '#000000',
        textDecorationLine: 'underline',
        fontFamily: 'Lato_700Bold',
    },
});

export default PropertyDescription;

