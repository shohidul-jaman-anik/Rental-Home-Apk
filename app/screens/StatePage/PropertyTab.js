import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import FontLoader from '../../../components/Spinners/FontLoader';

const PropertyTab = ({ navigation }) => {
    const [activeFilter, setActiveFilter] = useState('Popular');

    return (
        <FontLoader>
            <View style={styles.filterContainer}>
                <TouchableOpacity
                    style={[styles.filterButton, activeFilter === 'Popular' && styles.activeFilter]}
                    onPress={() => setActiveFilter('Popular')}>
                    <Text style={[styles.filterTitle, activeFilter === 'Popular' && styles.activeFilterTitle]}>Popular</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, activeFilter === 'Recently added' && styles.activeFilter]}
                    onPress={() => setActiveFilter('Recently added')}>
                    <Text style={[styles.filterTitle, activeFilter === 'Recently added' && styles.activeFilterTitle]}>Recently added</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, activeFilter === 'Nearby' && styles.activeFilter]}
                    onPress={() => setActiveFilter('Nearby')}>
                    <Text style={[styles.filterTitle, activeFilter === 'Nearby' && styles.activeFilterTitle]}>Nearby</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, activeFilter === 'Most Saved' && styles.activeFilter]}
                    onPress={() => setActiveFilter('Most Saved')}>
                    <Text style={[styles.filterTitle, activeFilter === 'Most Saved' && styles.activeFilterTitle]}>Most Saved</Text>
                </TouchableOpacity>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        paddingBottom: 6,
    },
    filterButton: {
        paddingVertical: 5,
    },
    activeFilter: {
        borderBottomWidth: 2,
        borderBottomColor: '#000000',
    },
    filterTitle: {
        fontSize: 15,
        fontFamily: "Lato_400Regular",
        borderBottomColor: '#000000',
    },
    activeFilterTitle: {
        fontFamily: "Lato_700Bold",
    },
});

export default PropertyTab;

// Lato_400Regular,
//     Lato_700Bold