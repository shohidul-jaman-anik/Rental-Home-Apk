import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { globalStyles } from '../../../styles/GlobalStyle';
import RightArrowIcon from 'react-native-vector-icons/AntDesign';
import FontLoader from '../../../../components/Spinners/FontLoader';

const GeneralProfile = ({ navigation }) => {
    return (
        <FontLoader>
            <View style={globalStyles.mainContainer}>
                <Text style={[styles.optionText, styles.generalText]}>General</Text>
                <TouchableOpacity onPress={() => { navigation.navigate('ChangePassword') }} style={styles.optionContainer}>
                    <Text style={styles.optionText}>Change Password</Text>
                    <RightArrowIcon name="right" size={16} color="#1C274C" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('PrivacyPolicyScreen') }} style={styles.optionContainer}>
                    <Text style={styles.optionText}>Security & Privacy</Text>
                    <RightArrowIcon name="right" size={16} color="#1C274C" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('ChangePassword') }} style={styles.optionContainer}>
                    <Text style={styles.optionText}>Notifications</Text>
                    <RightArrowIcon name="right" size={16} color="#1C274C" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionContainer}>
                    <Text style={styles.optionText}>Region & Country</Text>
                    <RightArrowIcon name="right" size={16} color="#1C274C" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('ChangePassword') }} style={styles.optionContainer}>
                    <Text style={styles.optionText}>App Update & Cache</Text>
                    <Text style={styles.versionText}>Ver 01.02.12</Text>
                    <RightArrowIcon name="right" size={16} color="#1C274C" />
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

export default GeneralProfile;
