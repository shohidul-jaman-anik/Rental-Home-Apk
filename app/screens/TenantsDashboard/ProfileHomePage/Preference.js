import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { globalStyles } from '../../../styles/GlobalStyle';
import RightArrowIcon from 'react-native-vector-icons/AntDesign';
import DarkModeSwitch from '../../../shared/providers/DarkModeSwitch';
import FontLoader from '../../../../components/Spinners/FontLoader';

const Preference = ({ navigation }) => {
    return (
        <FontLoader>
            <View style={globalStyles.mainContainer}>
                <Text style={[styles.optionText, styles.generalText]}>Preference</Text>
                <TouchableOpacity onPress={() => { navigation.navigate('ChangePassword') }} style={styles.optionContainer}>
                    <Text style={styles.optionText}>Language</Text>
                    <RightArrowIcon name="right" size={16} color="#1C274C" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('ChangePassword') }} style={styles.optionContainer}>
                    <Text style={styles.optionText}>Saved Location</Text>
                    <RightArrowIcon name="right" size={16} color="#1C274C" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('ChangePassword') }} style={styles.optionContainer}>
                    <Text style={styles.optionText}>Search History</Text>
                    <RightArrowIcon name="right" size={16} color="#1C274C" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionContainer}>
                    <Text style={styles.optionText}>Dark Mode</Text>
                    <DarkModeSwitch />
                </TouchableOpacity>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    optionContainer: {
        // borderBottomWidth: 1,
        borderColor: '#CCCCCC',
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    optionText: {
        fontSize: 16,
        color: '#000000',
        fontFamily: "Lato_400Regular"
    },
    generalText: {
        fontSize: 15,
        color: '#9AA0A6',
        marginBottom: 8
    },
    versionContainer: {
        alignItems: 'center',
        marginTop: 20,
    },
    versionText: {
        fontSize: 14,
        color: '#999999',
    },
});

export default Preference;
