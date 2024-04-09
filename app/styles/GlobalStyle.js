const { StyleSheet } = require("react-native");

export const globalStyles = StyleSheet.create({
    container: {
        paddingTop: 50,
        paddingBottom: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },
    BlackSection: {
        backgroundColor: "black",
    },
    title: {
        textAlign: 'center',
        fontSize: 22,
        marginBottom: 8,
        color: "white",
        // fontFamily: 'inter-bold'
    },
    subtitle: {
        textAlign: 'center',
        fontSize: 16,
        marginBottom: 16,
        color: "white",
        // fontFamily: 'inter-regular'
    },
});