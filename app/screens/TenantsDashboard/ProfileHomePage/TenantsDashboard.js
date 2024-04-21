import React from 'react';
import { View, ScrollView, TouchableOpacity, Text } from 'react-native';
import VerifiedTenants from './VerifiedTenants';
import GeneralProfile from './GeneralProfile';
import Preference from './Preference';
import Support from './Support';
import { globalStyles } from '../../../styles/GlobalStyle';

const TenantsDashboard = ({ navigation }) => {
    return (
        <View style={{ marginHorizontal: 14 }}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <VerifiedTenants navigation={navigation} />
                <GeneralProfile navigation={navigation} />
                <Preference navigation={navigation} />
                <Support navigation={navigation} />
                <TouchableOpacity style={[globalStyles.button, { marginBottom: 16 }]} onPress={() => {
                    navigation.navigate('ChangePassword');
                }}>
                    <Text style={[globalStyles.buttonText, { color: "red" }]}>Log Out</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

export default TenantsDashboard;
