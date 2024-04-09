import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Button, Image } from "react-native";
// import { Icon } from "react-native-elements"; 
import Icon from 'react-native-vector-icons/FontAwesome';
import Icons from 'react-native-vector-icons/FontAwesome5';
import logoLight from '../../../assets/images/Rental-Home-White.png'
import circularUSA from '../../../assets/images/circular-usa.png'

const AppFooter = () => {
    const handlePress = (link) => {
        console.log("Pressed:", link);
    };

    const socialMedia = [
        {
            icon: 'facebook',
            link: "/",
        },
        {
            icon: 'twitter',
            link: "/",
        },
        {
            icon: 'instagram',
            link: "/",
        },
        {
            icon: 'linkedin',
            link: "/",
        },
    ];

    const footerLinkData = [
        {
            heading: "Company",
            items: [
                {
                    text: "About",
                    link: "/about",
                },
                {
                    text: "Team",
                    link: "/team",
                },
                {
                    text: "Contact",
                    link: "/contact",
                },
                {
                    text: "FAQ",
                    link: "/frequent-ask-questions",
                },
            ],
        },
        {
            heading: "User",
            items: [
                {
                    text: "Blog",
                    link: "/blog",
                },
                {
                    text: "Pricing",
                    link: "/pricing",
                },
                {
                    text: "Tenant",
                    link: "/",
                },
                {
                    text: "Landlord",
                    link: "/become-landlord",
                },
            ],
        },
        {
            heading: "Corporate",
            items: [
                {
                    text: "Careers",
                    link: "/careers",
                },
                {
                    text: "Partners",
                    link: "/partnerships",
                },
                {
                    text: "Media Kit",
                    link: "/press-kit",
                },
                {
                    text: "Feedback",
                    link: "/feedback",
                },
            ],
        },
        {
            heading: "Legal",
            items: [
                {
                    text: "Terms",
                    link: "/",
                },
                {
                    text: "Privacy",
                    link: "/",
                },
                {
                    text: "Cookies",
                    link: "/",
                },
            ],
        },
    ];

    return (
        <View>
            <View style={styles.container}>
                <View style={styles.logoContainer}>
                    <Image
                        source={logoLight}
                        style={styles.logo}
                    />
                    <View style={styles.appLinksContainer}>
                        <TouchableOpacity style={styles.appLink}>
                            <Icon style={styles.icon} name="apple" size={25} color="white" />
                            <View>
                                <Text style={styles.appLinkTextHead}>Get in on</Text>
                                <Text style={styles.appLinkText}>Apple Store</Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.appLink}>
                            <Icons style={styles.icon} name="google-play" size={25} color="white" />
                            <View>
                                <Text style={styles.appLinkTextHead}>Get in on</Text>
                                <Text style={styles.appLinkText}>Google Play</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.footerLinksContainer}>
                    {footerLinkData.map((section, index) => (
                        <View key={index} style={styles.footerSection}>
                            <Text style={styles.heading}>{section.heading}</Text>
                            {section.items.map((item, idx) => (
                                <TouchableOpacity
                                    key={idx}
                                    onPress={() => handlePress(item.link)}
                                >
                                    <Text style={styles.link}>{item.text}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    ))}
                </View>
                <View style={styles.divider} />
                <View style={styles.bottomContainer}>
                    <Text style={styles.address}>280 N Old Woodward</Text>
                    <Text style={styles.address}>Birmingham, MI 48009</Text>

                    <View>
                        <Text style={styles.footerText}>© Rental Home - All Rights Reserved</Text>
                        <View style={styles.socialMediaContainer}>
                            <View style={styles.socialMediaContainer}>
                                {socialMedia.map((item, idx) => (
                                    <TouchableOpacity
                                        key={idx}
                                        onPress={() => handlePress(item.link)}
                                        style={{
                                            flexDirection: "row",
                                            height: 40,
                                            width: 40,
                                            borderRadius: 100,
                                            justifyContent: "center",
                                            alignItems: "center",
                                            backgroundColor: "transparent",
                                        }}
                                    >
                                        <Icon name={item.icon} size={25} color="white" />
                                    </TouchableOpacity>
                                ))}
                            </View>
                            <Image
                                source={circularUSA}
                                style={styles.flag}
                            />
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000000",
        paddingTop: 25,
        paddingBottom: 20,
    },
    logoContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: 20,
    },
    logo: {
        width: 100,
        height: 50,
        resizeMode: 'contain',
        marginRight:15
    },
    appLinksContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    appLink: {
        paddingHorizontal: 5,
        paddingVertical: 4,
        backgroundColor: "#0D0D0D",
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 5,
    },
    appLinkTextHead: {
        color: "white",
        fontSize: 13,
        marginLeft: 5,
    },
    appLinkText: {
        color: "white",
        fontSize: 13,
        fontWeight: "bold",
        marginLeft: 5,
    },
    icon: {
        color: "white",
        fontSize: 20,
    },
    footerLinksContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: 20,
        alignItems: "flex-start"
    },
    footerSection: {
        flex: 1,
        marginRight: 5,
        marginTop: 15,
    },
    heading: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 10,
    },
    link: {
        color: "white",
        fontSize: 14,
        marginBottom: 10,
    },
    divider: {
        marginVertical: 10,
        backgroundColor: "white",
        opacity: 0.5,
        height: 1,
        flex: 1,
        marginHorizontal: 20,
    },
    bottomContainer: {
        marginHorizontal: 20,
    },
    address: {
        color: "white",
        fontSize: 12,
        marginBottom: 8,
    },
    footerText: {
        color: "white",
        fontSize: 14,
        marginTop: 12,
        marginBottom: 5,
        textAlign: "center",
    },
    socialMediaContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    flag: {
        width: 24,
        height: 24,
        marginLeft: 15
    },
});

export default AppFooter;
