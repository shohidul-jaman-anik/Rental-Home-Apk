import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { globalStyles } from '../../../styles/GlobalStyle';
import userImg from '../../../../assets/images/user.png';
import VerifiedIcon from 'react-native-vector-icons/MaterialIcons';
import FontLoader from '../../../../components/Spinners/FontLoader';

const PropertyOwnerContact = ({ navigation, property }) => {
    return (
        <FontLoader>
            <View style={globalStyles.mainContainer}>
                <Text style={globalStyles.propertyMainTitle}>Property Contact</Text>
                <View style={styles.userSubContainer}>
                    <Image source={userImg}
                        style={{ width: 47, height: 45, resizeMode: 'cover' }} />
                    <View style={styles.userInfoContainer}>
                        <View style={styles.nameContainer}>
                            <Text style={styles.userName}>Cameron</Text>
                            <Text style={[styles.userName, styles.userLastName]}>Williamson</Text>
                            <VerifiedIcon name="verified" size={20} color="#2F76FF" />
                        </View>
                        <Text style={styles.userRole}>Homeowner</Text>
                    </View>
                </View>
                <View style={styles.cardContainer}>
                    <TouchableOpacity onPress={() => { navigation.navigate('ChangePassword') }} style={styles.card}>
                        <Text style={styles.cardTitle}>Message</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { navigation.navigate('ChangePassword') }} style={[styles.card, styles.rightCard]}>
                        <Text style={styles.rightCardTitle}>Get a tour</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    nameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    userSubContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
    },
    userInfoContainer: {
        marginLeft: 12
    },
    userName: {
        fontSize: 18,
        fontFamily: 'Lato_700Bold',
    },
    userRole: {
        color: '#9AA0A6',
        fontSize: 14,
        marginTop: 5,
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
        padding: 12,
        borderRadius: 10,
    },
    rightCard: {
        marginLeft: 10,
        backgroundColor: '#000000',
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 3,
        color: '#5f6368',
        fontFamily: "Lato_400Regular"
    },
    rightCardTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 3,
        color: '#FFFFFF',
        fontFamily: "Lato_400Regular"
    },
    userLastName: {
        marginHorizontal: 3,
    },
});

export default PropertyOwnerContact;
