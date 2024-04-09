import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { statusData } from '../../../constants/inputData';
import FontLoader from '../../../components/Spinners/FontLoader';
import useFetchPropertyData from '../../shared/hooks/useFetchPropertyData';

const StatesList = ({navigation}) => {
    const { property, loading, error } = useFetchPropertyData();

    return (
        <View style={styles.statesListContainer}>
            {statusData.map((e, key) => (
                <TouchableOpacity
                    key={key}
                    onPress={() => {
                        navigation.navigate('PropertyPage', { property, loading, error });
                    }}
                    style={styles.itemContainer}
                >
                    <Image
                        source={e?.image}
                        style={styles.image}
                    />
                        <Text style={styles.text}>{e?.text}</Text>
                    {/* <FontLoader>
                    </FontLoader> */}
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    statesListContainer: {
        flex: 1,
        backgroundColor: 'white',
        paddingTop: 20,
        paddingHorizontal: 12,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    itemContainer: {
        width: 100,
        flexDirection: 'column',
        alignItems: 'center',
        marginVertical: 6,
    },
    image: {
        width: 100,
        height: 100,
    },
    text: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 5,
        // fontFamily:"inter-bold"
    },
});

export default StatesList;
