import React, { useState } from 'react';
import { View, Text, TextInput, Button, TouchableOpacity, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/AntDesign';
import { Picker } from '@react-native-picker/picker';
import { monthLength } from '../../../../constants/inputData';

const SendRequirement = () => {
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [tenant, setTenant] = useState('');

    const handleDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowDatePicker(false);
        setDate(currentDate);
    };

    const showDatePickerModal = () => {
        setShowDatePicker(true);
    };

    const handleFormSubmit = () => {
        // Handle form submission logic here
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Send a Requirement</Text>
            <TouchableOpacity onPress={showDatePickerModal} style={styles.dateContainer}>
                <Text style={styles.dateText}>Selected Date: {date.toDateString()}</Text>
                <Icon name="calendar" size={24} color="black" />
            </TouchableOpacity>

            {/* display: spinner */}
            {showDatePicker && (
                <DateTimePicker
                    value={date}
                    mode="date"
                    display="default"
                    onChange={handleDateChange}
                />
            )}

            <Text style={styles.subtitle}>Choose number of tenants:</Text>
            <View style={styles.selectContainer}>
                <Picker
                    selectedValue={tenant}
                    style={styles.picker}
                    onValueChange={(itemValue, itemIndex) => setTenant(itemValue)}>
                    {[...Array(10)].map((_, index) => (
                        <Picker.Item key={index} label={`${index + 1} Tenant(s)`} value={`${index + 1}`} />
                    ))}
                </Picker>
            </View>

            <Text style={styles.subtitle}>Choose number of months:</Text>
            <View style={styles.selectContainer}>
                <Picker
                    selectedValue={tenant}
                    style={styles.picker}
                    onValueChange={(itemValue, itemIndex) => setTenant(itemValue)}>
                    {monthLength.map((option, index) => (
                        <Picker.Item key={index} label={option.text} value={option.value} />
                    ))}
                </Picker>
            </View>

            <TextInput
                placeholder="Enter your message..."
                style={[styles.input, { fontSize: 17 }]}
                multiline
                textAlignVertical="top"
            />
            <TouchableOpacity style={styles.SendMessagebutton} onPress={handleFormSubmit}>
                <Text style={styles.sendMessageText}>Send</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        borderRadius: 10,
        padding: 15,
        marginTop: 10,
        marginHorizontal: 5,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 17,
        marginBottom:7
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    dateText: {
        flex: 1,
        fontSize: 17,
    },
    selectContainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        marginBottom: 15
    },
    picker: {
        height: 35,
        borderWidth: 1,
        borderColor: '#cccccc',
        borderRadius: 5,
        marginBottom: 15,
    },
    input: {
        borderWidth: 1,
        borderColor: '#cccccc',
        borderRadius: 5,
        padding: 20,
        marginBottom: 20,
        minHeight: 150,
    },
    SendMessagebutton: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: "gray",
        borderWidth: 1.6
    },
    sendMessageText: {
        color: 'black',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default SendRequirement;

