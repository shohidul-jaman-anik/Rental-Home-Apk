import React from 'react';
import { View, Text, TouchableOpacity, Button } from 'react-native';

const AccountScreen = ({ navigation }) => {
    return (
        <View>
            <Text>Register:</Text>
            {/* <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={{color:"black"}}>Sign Up</Text>
            </TouchableOpacity> */}

            <Button
                title="Go to Register"
                onPress={() => navigation.navigate('Register')}
            />

            <Text>Login:</Text>
            <Button
                title="Go to login"
                onPress={() => navigation.navigate('Login')}
            />
        </View>
    );
};

export default AccountScreen;
