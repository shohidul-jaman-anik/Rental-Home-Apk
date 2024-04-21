import React from 'react';
import { View, Text, Button, ScrollView } from 'react-native';
import { globalStyles } from '../../../app/styles/GlobalStyle';
import HeroSection from './HeroSection';
import StatesList from './StatesList';
import ProcessStep from './ProcessStep';

const HomeScreens = ({ navigation }) => {
    return (
        <View>
            <ScrollView showsVerticalScrollIndicator={false}>
                <HeroSection />
                {/* <ProcessStep /> */}
                <StatesList navigation={navigation} />
            </ScrollView>
        </View>
    );
};

export default HomeScreens;