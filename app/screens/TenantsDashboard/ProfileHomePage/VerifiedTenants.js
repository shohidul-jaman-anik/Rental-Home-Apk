import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { globalStyles } from '../../../styles/GlobalStyle';
import userImg from '../../../../assets/images/user.png';
import RightArrowIcon from 'react-native-vector-icons/AntDesign';
import FontLoader from '../../../../components/Spinners/FontLoader';

const VerifiedTenants = ({ navigation }) => {
    return (
        <FontLoader>
            <View style={globalStyles.mainContainer}>
                <TouchableOpacity onPress={() => { navigation.navigate('ChangePassword') }} style={styles.userContainer}>
                    <View style={styles.userSubContainer}>
                        <Image source={userImg}
                            style={{ width: 47, height: 45, resizeMode: 'cover' }} />
                        <View style={styles.userInfoContainer}>
                            <Text style={styles.userName}>Cameron Williamson</Text>
                            <Text style={styles.verifyText}>Verify your account</Text>
                        </View>
                    </View>
                    <RightArrowIcon name="right" size={16} color="#1C274C" />
                </TouchableOpacity>
                <View style={styles.cardContainer}>
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Your Schedule Tour</Text>
                        <Text style={styles.cardValue}>0</Text>
                    </View>
                    <View style={[styles.card, styles.rightCard]}>
                        <Text style={styles.cardTitle}>Booked</Text>
                        <Text style={styles.cardValue}>0</Text>
                    </View>
                </View>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    userContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
        justifyContent: "space-between"
    },
    userSubContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    userInfoContainer: {
        marginLeft: 12
    },
    userName: {
        fontSize: 17,
        fontWeight: 'bold',
        fontFamily: "Lato_400Regular"
    },
    verifyText: {
        color: '#9AA0A6',
        fontSize: 14,
        marginTop: 3,
        fontFamily: "Lato_400Regular"
    },
    cardContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    card: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        padding: 8,
        borderRadius: 10,
    },
    rightCard: {
        marginLeft: 10
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 3,
        color: '#5f6368',
        fontFamily: "Lato_400Regular"
    },
    cardValue: {
        fontSize: 17,
        color: 'black',
        fontWeight: "bold",
        fontFamily: "Lato_400Regular"
    },
});

export default VerifiedTenants;
