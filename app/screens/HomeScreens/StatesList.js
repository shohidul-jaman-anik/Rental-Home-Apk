import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { statusData } from '../../../constants/inputData';
import useFetchPropertyData from '../../shared/hooks/useFetchPropertyData';
import { globalStyles } from '../../styles/GlobalStyle';
import FontLoader from '../../../components/Spinners/FontLoader';

const StatesList = ({ navigation }) => {
    const { property, loading, error } = useFetchPropertyData();

    return (
        <FontLoader>
            <View style={styles.stateListPadding}>
                <Text style={[globalStyles.title, styles.modifyTitle]}>State Location</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    pagingEnabled>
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
                </ScrollView>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    stateListPadding: {
        marginHorizontal: 8,
        marginTop: 8,
    },
    itemContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        marginRight: 0,
    },
    stateImage: {
        width: 280,
        height: 205,
        borderRadius: 12,
        resizeMode: 'stretch',
    },
    text: {
        fontSize: 18,
        textAlign: 'center',
        marginTop: 5,
        fontFamily: 'Lato_700Bold',
        color: "black"
    },
    modifyTitle: {
        marginLeft:14
    },
});

export default StatesList;
