import { ScrollView, Text, StyleSheet, View } from 'react-native';
import FontLoader from '../../../../../components/Spinners/FontLoader';

const ServiceProviderItem = ({item}) => {
    return (
        <View style={styles.serviceProvidersItem}>
            <View style={styles.dot} />
            <Text style={styles.policyText}>{item}</Text>
        </View>
    );
};

const PrivacyPolicyScreen = () => {
    return (
        <FontLoader>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>Privacy Policy</Text>

                <Text style={styles.heading}>Information Collection and Use</Text>
                <Text style={styles.paragraph}>
                    For a better experience while using our Service, we may require you to provide us with certain personally identifiable information, including but not limited to your name, phone number, and postal address. The information that we collect will be used to contact or identify you.
                </Text>

                <Text style={styles.heading}>Log Data</Text>
                <Text style={styles.paragraph}>
                    We collect information that your browser sends to us whenever you visit our Service. This may include your computer's Internet Protocol (“IP”) address, browser version, pages of our Service that you visit, the time and date of your visit, the time spent on those pages, and other statistics.
                </Text>

                <Text style={styles.heading}>Cookies</Text>
                <Text style={styles.paragraph}>
                    Cookies are files with small amount of data that is commonly used an anonymous unique identifier. These are sent to your browser from the website that you visit and are stored on your computer's hard drive.
                </Text>
                <Text style={styles.paragraph}>
                    Our App uses these “cookies” to collection information and to improve our Service. You have the option to either accept or refuse these cookies, and know when a cookie is being sent to your computer. If you choose to refuse our cookies, you may not be able to use some portions of our Service.
                </Text>

                <Text style={styles.heading}>Service Providers</Text>
                <Text style={styles.paragraph}>
                    We may employ third-party companies and individuals due to the following reasons:
                </Text>
                <Text style={styles.paragraph}>
                    <ServiceProviderItem item="To facilitate our Service;" />
                    <ServiceProviderItem item="To provide the Service on our behalf;" />
                    <ServiceProviderItem item="To perform Service-related services; or" />
                    <ServiceProviderItem item="To assist us in analyzing how our Service used." />
                </Text>
                <Text style={styles.paragraph}>
                    We want to inform our Service users that these third parties have access to your Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.
                </Text>

                <Text style={styles.heading}>Security</Text>
                <Text style={styles.paragraph}>
                    We value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.
                </Text>

                <Text style={styles.heading}>Links to Other Sites</Text>
                <Text style={styles.paragraph}>
                    Our Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us. Therefore, we strongly advise you to review the Privacy Policy of these websites. We have no control over, and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
                </Text>

                <Text style={styles.heading}>Children's Privacy</Text>
                <Text style={styles.paragraph}>
                    Our Services do not address anyone under the age of 13. We do not knowingly collect personal identifiable information from children under 13. In the case we discover that a child under 13 has provided us with personal information, we immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us so that we will be able to do necessary actions.
                </Text>

                <Text style={styles.heading}>Changes to This Privacy Policy</Text>
                <Text style={styles.paragraph}>
                    We may update our Privacy Policy from time to time. Thus, we advise you to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately, after they are posted on this page.
                </Text>

                {/* More sections can be added similarly */}

                <Text style={styles.footer}>
                    If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us.
                </Text>
            </ScrollView>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingVertical: 30,
    },
    title: {
        fontSize: 24,
        fontFamily: 'Lato_700Bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    heading: {
        fontSize: 18,
        fontFamily: 'Lato_700Bold',
        marginTop: 20,
    },
    paragraph: {
        fontSize: 16,
        marginTop: 10,
        lineHeight: 24,
        fontFamily: 'Lato_400Regular',
    },
    footer: {
        fontSize: 16,
        marginTop: 20,
        fontFamily: 'Lato_400Regular',
        fontStyle: 'italic',
        textAlign: 'center',
    },
    serviceProvidersItem: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginBottom: 8,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: 'gray',
        marginRight: 10,
    },
    policyText: {
        fontSize: 16,
        color: '#333333',
        fontFamily: 'Lato_400Regular',
        flexWrap: "wrap",
    },
});

export default PrivacyPolicyScreen;