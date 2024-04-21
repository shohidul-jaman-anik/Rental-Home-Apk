// import React, { useState } from 'react';
// import { View, Text, Switch, StyleSheet, TouchableOpacity, Animated, Easing } from 'react-native';

// const DarkModeSwitch = () => {
//     const [darkMode, setDarkMode] = useState(false);
//     const [animatedValue] = useState(new Animated.Value(0));

//     const toggleSwitch = () => {
//         setDarkMode(previousState => !previousState);
//         Animated.timing(
//             animatedValue,
//             {
//                 toValue: darkMode ? 0 : 1,
//                 duration: 300,
//                 easing: Easing.linear,
//                 useNativeDriver: true
//             }
//         ).start();
//     };

//     const translateX = animatedValue.interpolate({
//         inputRange: [0, 1],
//         outputRange: [0, 36], // Adjust as needed for your design
//     });

//     return (
//         <View style={styles.container}>
//             <Text style={styles.label}>Dark Mode</Text>
//             <TouchableOpacity activeOpacity={0.7} onPress={toggleSwitch}>
//                 <View style={styles.switchContainer}>
//                     <Animated.View style={[styles.switchTrack, darkMode && { backgroundColor: '#4CAF50' }]}>
//                         <Animated.View style={[styles.switchThumb, { transform: [{ translateX }] }]} />
//                     </Animated.View>
//                 </View>
//             </TouchableOpacity>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginBottom: 16,
//     },
//     label: {
//         fontSize: 18,
//         marginRight: 8,
//     },
//     switchContainer: {
//         width: 70,
//         height: 36,
//         borderRadius: 18,
//         borderWidth: 2,
//         borderColor: '#ddd',
//         justifyContent: 'center',
//     },
//     switchTrack: {
//         width: 34,
//         height: 32,
//         borderRadius: 16,
//         backgroundColor: '#ddd',
//         justifyContent: 'center',
//         alignItems: 'center',
//         position: 'relative',
//     },
//     switchThumb: {
//         width: 28,
//         height: 28,
//         borderRadius: 14,
//         backgroundColor: '#fff',
//         position: 'absolute',
//     },
// });

// export default DarkModeSwitch;


import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing } from 'react-native';

const DarkModeSwitch = () => {
    const [isActive, setIsActive] = useState(false);
    const [animation] = useState(new Animated.Value(0));

    const toggleSwitch = () => {
        setIsActive(previousState => !previousState);
        Animated.timing(animation, {
            toValue: isActive ? 0 : 1,
            duration: 300,
            easing: Easing.linear,
            useNativeDriver: true,
        }).start();
    };

    const translateX = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 32],
    });

    return (
        <TouchableOpacity activeOpacity={0.7} onPress={toggleSwitch}>
            <View style={[styles.container, isActive && styles.activeContainer]}>
                <View style={styles.toggle} />
                <Animated.View style={[styles.slider, { transform: [{ translateX }] }]} />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 60,
        height: 26,
        borderRadius: 18,
        backgroundColor: '#ddd',
        justifyContent: 'center',
        paddingHorizontal: 14,
    },
    activeContainer: {
        backgroundColor: '#53A4F7',
        // backgroundColor: '#4CAF50',
    },
    slider: {
        width: 20,
        height: 20,
        borderRadius: 16,
        backgroundColor: '#fff',
        position: 'absolute',
        left: 4,
    },
});

export default DarkModeSwitch;
