const { StyleSheet } = require("react-native");

export const globalStyles = StyleSheet.create({
    container: {
        paddingTop: 50,
        paddingBottom: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },
    BlackSection: {
        backgroundColor: "red",
    },
    title: {
        // textAlign: 'center',
        fontSize: 22,
        marginBottom: 10,
        color: "black",
        fontFamily: 'Lato_700Bold',
    },
    subtitle: {
        textAlign: 'center',
        fontSize: 16,
        marginBottom: 16,
        color: "black",
        fontFamily: 'Lato_400Regular',
    },
    button: {
        backgroundColor: '#F8F9FA',
        borderRadius: 10,
        marginTop: 20,
        padding: 7,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        borderColor: 'transparent',
        borderWidth: 1.6
    },
    buttonText: {
        color: 'black',
        fontSize: 16,
        fontFamily: 'Lato_400Regular',
    },
    divider: {
        marginVertical: 25,
        backgroundColor: "gray",
        opacity: 0.5,
        height: 1,
        flex: 1,
    },
    mainContainer: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: '#ffffff',
        borderRadius: 12,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        // elevation: 3,
        marginTop: 14
    },
    propertyMainTitle: {
        fontSize: 18,
        color: '#000000',
        marginBottom: 10,
        fontFamily: 'Lato_700Bold',
        letterSpacing: 1,
    },
});