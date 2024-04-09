import React from 'react';
import { ActivityIndicator} from 'react-native';
import { useFonts } from 'expo-font';
import { Inter_400Regular, Inter_700Bold } from '@expo-google-fonts/inter';

const FontLoader = ({ children }) => {
    let [fontsLoaded] = useFonts({
        "inter-regular": Inter_400Regular,
        "inter-bold": Inter_700Bold,
    });

    if (!fontsLoaded) {
        return <ActivityIndicator />;
    }

    return children;
};

export default FontLoader;
