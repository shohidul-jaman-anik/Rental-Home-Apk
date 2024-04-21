// import React from 'react';
// import { View, ActivityIndicator, StyleSheet } from 'react-native';

// const Loading = ({ visible }) => {
//     if (!visible) return null;

//     return (
//         <View style={styles.overlay}>
//             <View style={styles.container}>
//                 <ActivityIndicator size="large" color="white" />
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     overlay: {
//         ...StyleSheet.absoluteFillObject,
//         backgroundColor: 'rgba(0, 0, 0, 0.4)',
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     container: {
//         backgroundColor: 'transparent',
//         padding: 20,
//         borderRadius: 10,
//     },
// });

// export default Loading;

import React from 'react';
import { View, ActivityIndicator, StyleSheet, Animated, Easing } from 'react-native';

const Loading = ({ visible }) => {
    if (!visible) return null;

    const spinValue = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        Animated.loop(
            Animated.timing(spinValue, {
                toValue: 1,
                duration: 1500,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();
    }, [spinValue]);

    const spin = spinValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <View style={styles.overlay}>
            <Animated.View style={[styles.container, { transform: [{ rotate: spin }] }]}>
                <View style={styles.circle}>
                    <ActivityIndicator size="large" color="white" />
                </View>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        backgroundColor: 'transparent',
        padding: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.7)',
    },
    // circle: {
    //     width: 80,
    //     height: 80,
    //     borderRadius: 40,
    //     backgroundColor: 'rgba(0, 0, 0, 0.7)',
    //     justifyContent: 'center',
    //     alignItems: 'center',
    // },
});

export default Loading;
