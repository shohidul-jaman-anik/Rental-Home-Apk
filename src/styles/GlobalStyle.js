const { StyleSheet } = require("react-native");

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    heading: {
        fontFamily: 'sans-serif',
        fontSize: 36,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        color: 'red'
    },
    subHeading: {
        fontFamily: 'sans-serif',
        fontSize: 18,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
});