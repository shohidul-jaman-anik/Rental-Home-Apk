import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { statusData } from '../../../constants/inputData';
import useFetchPropertyData from '../../shared/hooks/useFetchPropertyData';
import { globalStyles } from '../../styles/GlobalStyle';

const StateListReserve = ({ navigation }) => {
    const { property, loading, error } = useFetchPropertyData();

    return (
        <View style={styles.stateListPadding}>
            <Text style={globalStyles.title}>Featured Properties</Text>
            <View style={styles.statesListContainer}>
                {statusData.map((e, key) => (
                    <TouchableOpacity
                        key={key}
                        onPress={() => {
                            navigation.navigate('PropertyPage', { property, loading, error, state: e });
                        }}
                        style={styles.itemContainer}
                    >
                        <Image
                            source={e?.image}
                            style={styles.stateImage}
                        />
                        <Text style={styles.text}>{e?.text}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    stateListPadding: {
        paddingVertical: 16,
    },
    statesListContainer: {
        flex: 1,
        backgroundColor: 'white',
        paddingHorizontal: 16,
        marginTop: 10,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        borderRadius: 10
    },
    itemContainer: {
        width: 100,
        flexDirection: 'column',
        alignItems: 'center',
        marginVertical: 6,
    },
    stateImage: {
        width: 110,
        height: 110,
    },
    text: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 5,
        fontWeight: "bold",
    },
});

export default StateListReserve;
