// In AllReviewsScreen.js
import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Image, TouchableOpacity, } from 'react-native';
import StarIcon from 'react-native-vector-icons/Octicons';
import { Picker } from '@react-native-picker/picker';

const AllReviewsScreen = ({ route }) => {
    const { data, averageRating } = route.params;
    const [expandedReviews, setExpandedReviews] = useState(new Array(data?.length).fill(false));
    const [selectedValue, setSelectedValue] = useState('newest');

    // const calculateAverageRating = (data) => {
    //     if (data?.length === 0) return 0;

    //     const totalRating = data.reduce((acc, item) => acc + item?.rating, 0);
    //     const averageRating = totalRating / data?.length;
    //     return averageRating;
    // };

    // // averageRating Calculate:
    // const averageRating = calculateAverageRating(data);

    const toggleText = (index) => {
        const newExpandedReviews = [...expandedReviews];
        newExpandedReviews[index] = !newExpandedReviews[index];
        setExpandedReviews(newExpandedReviews);
    };

    return (
        <ScrollView showsVerticalScrollIndicator={false} style={styles.reviewMainContainer}>
            <View style={styles.header}>
                {
                    Array.from({ length: Math.round(averageRating) }, (_, index) => (
                        <View key={index} style={{ marginRight: 2 }}>
                            <StarIcon name="star-fill" size={18} color="gold" />
                        </View>
                    ))
                }
                <Text style={styles.rating}>{averageRating.toFixed(1)} Rating</Text>

                <Picker
                    style={styles.dropdown}
                    selectedValue={selectedValue}
                    onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}
                >
                    <Picker.Item label="Newest" value="newest" />
                    <Picker.Item label="Oldest" value="oldest" />
                    <Picker.Item label="High Rating" value="high" />
                    <Picker.Item label="Low Rating" value="low" />
                </Picker>
            </View>
            <View>
                {data.map((review, index) => (
                    <View key={review?._id} style={styles.reviewContainer}>
                        <View style={styles.reviewWriterContainer}>
                            <Image source={{ uri: review?.avatar }} style={styles.avatar} />
                            <View style={styles.reviewWriterContent}>
                                <Text style={styles.reviewerName}>{review?.name}</Text>
                                <Text>{new Date(review?.created_at).toLocaleDateString()}</Text>
                            </View>
                        </View>
                        <View style={styles.showingStar}>
                            {Array.from({ length: Math.round(averageRating) }, (_, index) => (
                                <StarIcon key={index} name="star-fill" size={12} color="gold" />
                            ))}
                        </View>
                        <TouchableOpacity onPress={() => toggleText(index)}>
                            <Text style={styles.reviewMessage}>
                                {expandedReviews[index] ? (
                                    <>
                                        {review?.message}
                                        <Text style={styles.seeLess}> See less</Text>
                                    </>
                                ) : (
                                    <>
                                        {`${review?.message.slice(0, 100)}... `}
                                        <Text style={styles.seeMore}> See more</Text>
                                    </>
                                )}
                            </Text>
                        </TouchableOpacity>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
};
const styles = StyleSheet.create({
    reviewMainContainer: {
        flex: 1,
        marginTop: 15,
        marginBottom: 30,
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    showingStar: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 8,
    },
    rating: {
        marginLeft: 5,
        fontSize:20
    },
    sort: {
        marginLeft: 'auto',
    },
    reviewContainer: {
        marginTop: 10,
        borderRadius: 15,
    },
    reviewWriterContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 4,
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
        fontSize: 20,
    },
    reviewMessage: {
        fontSize: 18,
        fontWeight: 'normal',
        marginBottom: 15,
    },
    seeMore: {
        color: 'gray',
        textDecorationLine: 'underline',
    },
    seeLess: {
        color: 'gray',
        textDecorationLine: 'underline',
    },
    dropdown: {
        backgroundColor: '#fafafa',
        flex: 1,
        marginLeft: 20
    },
});

export default AllReviewsScreen;
