import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import StarIcon from 'react-native-vector-icons/Octicons';
import { globalStyles } from '../../../styles/GlobalStyle';
import FontLoader from '../../../../components/Spinners/FontLoader';

const PropertyDetailReviews = ({ navigation }) => {
    const [showFullText, setShowFullText] = useState(false);
    const [selectedValue, setSelectedValue] = useState('newest');

    const data = [
        {
            _id: 1,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 4,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
        {
            _id: 2,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 5,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
        {
            _id: 3,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 5,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
        {
            _id: 4,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 5,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
        {
            _id: 5,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 5,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
        {
            _id: 6,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 5,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
        {
            _id: 7,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 5,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
        {
            _id: 8,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 5,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
        {
            _id: 9,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 5,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
        {
            _id: 10,
            name: "Bessie Cooper",
            avatar: "https://i.ibb.co/5vSsrSH/women.jpg",
            rating: 5,
            message:
                "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors",
            images: [
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
                "https://i.ibb.co/fMj7ZY6/property-example-2.webp",
                "https://i.ibb.co/8Bmx2Bz/property-example-3.jpg",
            ],
            created_at: "2024-02-14T16:52:23.295Z",
        },
    ];

    const calculateAverageRating = (data) => {
        if (data?.length === 0) return 0;

        const totalRating = data.reduce((acc, item) => acc + item?.rating, 0);
        const averageRating = totalRating / data?.length;
        return averageRating;
    };

    // Usage example
    const averageRating = calculateAverageRating(data);

    const toggleText = () => {
        setShowFullText(!showFullText);
    };

    return (
        <FontLoader>
            <View style={globalStyles.mainContainer}>
                <View style={styles.mainTitleContainer}>
                    <Text style={globalStyles.propertyMainTitle}>Review</Text>
                    {
                        data?.length > 5 && (<TouchableOpacity onPress={() => {
                            navigation.navigate('AllReviewsScreen', { data: data, averageRating: averageRating });
                        }}>
                            <Text style={styles.totalReviews}>See All</Text>
                        </TouchableOpacity>)
                    }
                </View>
                <View style={styles.header}>
                    {
                        Array.from({ length: Math.round(averageRating) }, (_, index) => (
                            <View key={index} style={{ marginRight: 2 }}>
                                <StarIcon name="star-fill" size={18} color="#FFB71E" />
                            </View>
                        ))
                    }
                    <Text style={styles.rating}>{averageRating.toFixed(1)}/5</Text>
                    <Text style={styles.totalReviews}>{data?.length} Reviews</Text>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    pagingEnabled
                >
                    {data.slice(0, 5).map((review, index) => (
                        <View key={review?._id} style={styles.reviewContainer}>
                            <View style={styles.reviewWriterContainer}>
                                <Image source={{ uri: review?.avatar }} style={styles.avatar} />
                                <View style={styles.reviewWriterContent}>
                                    <Text style={styles.reviewerName}>{review?.name}</Text>
                                    <Text style={styles.reviewerDate}>{new Date(review?.created_at).toLocaleDateString()}</Text>
                                </View>
                            </View>
                            <TouchableOpacity onPress={toggleText}>
                                <Text style={styles.reviewMessage}>
                                    {showFullText ? (
                                        <>
                                            {review?.message}{'  '}
                                            <Text onPress={toggleText} style={styles.seeLess}>
                                                See less
                                            </Text>
                                        </>
                                    ) : (
                                        <>
                                                {`${review?.message.slice(0, 100)}...`}{'  '}
                                            <Text onPress={toggleText} style={styles.seeMore}>
                                                See more
                                            </Text>
                                        </>
                                    )}
                                </Text>
                            </TouchableOpacity>
                            <View style={[styles.header, { flexDirection: 'row', justifyContent: 'flex-end' }]}>
                                {Array.from({ length: Math.round(averageRating) }, (_, index) => (
                                    <StarIcon style={{ marginRight: 4 }} key={index} name="star-fill" size={22} color="#FFB71E" />
                                ))}
                            </View>
                        </View>
                    ))}
                </ScrollView>
                {/* <View style={globalStyles.divider} /> */}
            </View>
        </FontLoader>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    mainTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "space-between"
    },
    rating: {
        marginLeft: 5,
        marginRight: 20,
        fontSize: 16,
        fontFamily: 'Lato_400Regular',
    },
    totalReviews: {
        fontSize: 16,
        fontFamily: 'Lato_400Regular',
    },
    reviewContainer: {
        width: 300,
        backgroundColor: "white",
        marginTop: 10,
        padding: 15,
        borderRadius: 12,
        borderWidth: 2,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        borderColor: "#F1F3F4",
    },
    reviewWriterContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
    },
    reviewWriterContent: {
        marginLeft: 13,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    reviewerName: {
        fontSize: 18,
        fontFamily: 'Lato_700Bold',
    },
    reviewerDate: {
        fontSize: 14,
        fontFamily: 'Lato_400Regular',
        color: '#9AA0A6',
        marginTop: 4,
    },
    reviewMessage: {
        fontSize: 16,
        fontWeight: 'normal',
        marginBottom: 12,
        fontFamily: 'Lato_400Regular',
    },
    seeMore: {
        color: 'gray',
        textDecorationLine: 'underline',
        fontFamily: 'Lato_700Bold'
    },
    seeLess: {
        color: 'gray',
        textDecorationLine: 'underline',
        fontFamily: 'Lato_700Bold'
    },
    dropdown: {
        backgroundColor: '#fafafa',
        flex: 1,
        marginLeft: 20
    },
});

export default PropertyDetailReviews;
