// import { ActivityIndicator } from 'react-native';
import {
    useFonts,
    Lato_400Regular,
    Lato_400Regular_Italic,
    Lato_700Bold,
    Lato_700Bold_Italic,
} from '@expo-google-fonts/lato';

const FontLoader = ({ children }) => {
    let [fontsLoaded] = useFonts({
        Lato_400Regular,
        Lato_400Regular_Italic,
        Lato_700Bold,
        Lato_700Bold_Italic,
    });

    if (!fontsLoaded) {
        return null;
    }

    return children;
};

export default FontLoader;

