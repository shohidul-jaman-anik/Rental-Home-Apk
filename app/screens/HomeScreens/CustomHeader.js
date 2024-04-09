import { StyleSheet, Text, View, Image } from 'react-native';

const CustomHeader = (props) => {
    const { title } = props;
    return (
        <View style={styles.headerContainer}>
            <Image style={styles.appLogo} source={require('../../../assets/images/Rental-Home-Black.png')} />
            <Text style={styles.stackTitleText}>{title}</Text>
        </View>
    )
}

export const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width:"100%",
        height:"100%",
    },
    appLogo: {
        width: 120,
        resizeMode: 'contain',
    },
    stackTitleText: {
        fontWeight: 'bold',
        fontSize: 20,
        color: "black",
        marginLeft: 10
    },
});

export default CustomHeader;