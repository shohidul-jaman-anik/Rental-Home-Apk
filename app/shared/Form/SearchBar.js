// import React from 'react';
// import { View, StyleSheet, TouchableOpacity,  } from 'react-native';
// import { TextInput } from 'react-native-paper';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { Button } from 'react-native-paper';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { Picker } from '@react-native-picker/picker';
// import { guestQuentityData, monthLength } from '../../../constants/inputData';


// const SearchBar = () => {
//     const [location, setLocation] = React.useState('');
//     const [date, setDate] = React.useState(new Date());
//     const [showDatePicker, setShowDatePicker] = React.useState(false);
//     const [length, setLength] = React.useState('');
//     const [tenant, setTenant] = React.useState('');

//     const handleDateChange = (event, selectedDate) => {
//         setShowDatePicker(false);
//         setDate(selectedDate || date);
//     };

//     return (
//         <View style={styles.SearchBarMainContainer}>
//             <View style={styles.SearchBarContainer}>
//                 <TextInput
//                     label="Enter Location"
//                     value={location}
//                     onChangeText={setLocation}
//                     style={styles.input}
//                 />
//                 {showDatePicker && (
//                     <DateTimePicker
//                         value={date}
//                         mode="date"
//                         display="default"
//                         onChange={handleDateChange}
//                     />
//                 )}
//                 <TouchableOpacity onPress={() => setShowDatePicker(true)}>
//                     <TextInput
//                         label="Date"
//                         value={date.toDateString()}
//                         editable={false}
//                         style={styles.input}
//                     />
//                 </TouchableOpacity>
//                 <Picker
//                     selectedValue={length}
//                     style={[styles.dropdown, styles.picker]}
//                     onValueChange={(itemValue, itemIndex) => setLength(itemValue)}
//                 >
//                     <Picker.Item label="Select Length" value="" />
//                     {monthLength.map(({ text, value }) => (
//                         <Picker.Item key={value} label={text} value={String(value)} />
//                     ))}
//                 </Picker>
//                 <Picker
//                     selectedValue={tenant}
//                     style={[styles.dropdown, styles.picker]}
//                     onValueChange={(itemValue, itemIndex) => setTenant(itemValue)}
//                 >
//                     <Picker.Item label="Select Tenants" value="" />
//                     {guestQuentityData.map(({ text, value }) => (
//                         <Picker.Item key={value} label={text} value={String(value)} />
//                     ))}
//                 </Picker>
//                 <Button
//                     icon={() => <Icon name="search" size={20} color="white" />}
//                     mode="contained"
//                     onPress={() => console.log('Search pressed')}
//                     style={styles.button}
//                     labelStyle={{ fontSize: 17 }}
//                 >
//                     Find
//                 </Button>
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     SearchBarMainContainer: {
//         paddingHorizontal: 14,
//         width: "100%",
//         backgroundColor: 'rgba(255, 255, 255, 0.5)'
//     },
//     SearchBarContainer: {
//         marginTop: 90,
//         paddingHorizontal: 16,
//         height:330,
//         justifyContent: 'center',
//         width: "100%",
//         backgroundColor: "white",
//         // backgroundColor: "rgba(0, 0, 0, 0.5)",
//         borderRadius:12,
//     },
//     input: {
//         marginBottom: 7,
//         height: 54,
//         backgroundColor: '#fafafa',
//         borderRadius: 0,
//     },
//     dropdown: {
//         backgroundColor: '#fafafa',
//     },
//     picker: {
//         height: 20,
//         marginBottom: 7,
//     },
//     button: {
//         height: 54,
//         justifyContent: 'center',
//         marginTop: 2,
//         backgroundColor: "#0E1013",
//         borderRadius:4
//     },
// });

// export default SearchBar;




import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { TextInput } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import TenantsIcon from 'react-native-vector-icons/FontAwesome6';
import TimerIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Picker } from '@react-native-picker/picker';
import { guestQuentityData, monthLength } from '../../../constants/inputData';

const SearchBar = () => {
    const [location, setLocation] = React.useState('');
    const [date, setDate] = React.useState(new Date());
    const [showDatePicker, setShowDatePicker] = React.useState(false);
    const [length, setLength] = React.useState('');
    const [tenant, setTenant] = React.useState('');

    const handleDateChange = (event, selectedDate) => {
        setShowDatePicker(false);
        setDate(selectedDate || date);
    };

    return (
        <View style={styles.SearchBarMainContainer}>
            <View style={styles.SearchBarContainer}>
                <View style={styles.inputContainer}>
                    <Icon name="location" size={20} color="#888" style={styles.icon} />
                    <TextInput
                        label="Enter Location"
                        value={location}
                        onChangeText={setLocation}
                        style={styles.input}
                    />
                </View>
                {showDatePicker && (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={handleDateChange}
                    />
                )}
                <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                    <View style={styles.inputContainer}>
                        <Icon name="calendar" size={20} color="#888" style={styles.icon} />
                        <TextInput
                            label="Date"
                            value={date.toDateString()}
                            editable={false}
                            style={styles.input}
                        />
                    </View>
                </TouchableOpacity>
                <View style={styles.inputContainer}>
                    <TimerIcon name="timer" size={20} color="#888" style={styles.icon} />
                    <Picker
                        selectedValue={length}
                        style={[styles.dropdown, styles.picker]}
                        onValueChange={(itemValue, itemIndex) => setLength(itemValue)}
                    >
                        <Picker.Item label="Select Length" value="" />
                        {monthLength.map(({ text, value }) => (
                            <Picker.Item key={value} label={text} value={String(value)} />
                        ))}
                    </Picker>
                </View>
                <View style={styles.inputContainer}>
                    <TenantsIcon name="user-group" size={18} color="#888" style={styles.icon} />
                    <Picker
                        selectedValue={tenant}
                        style={[styles.dropdown, styles.picker]}
                        onValueChange={(itemValue, itemIndex) => setTenant(itemValue)}
                    >
                        <Picker.Item label="Select Tenants" value="" />
                        {guestQuentityData.map(({ text, value }) => (
                            <Picker.Item key={value} label={text} value={String(value)} />
                        ))}
                    </Picker>
                </View>
                <Button
                    icon={() => <Icon name="search" size={20} color="white" />}
                    mode="contained"
                    onPress={() => console.log('Search pressed')}
                    style={styles.button}
                    labelStyle={{ fontSize: 17 }}
                >
                    Find
                </Button>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    SearchBarMainContainer: {
        paddingHorizontal: 14,
        width: "100%",
        backgroundColor: 'rgba(255, 255, 255, 0.5)'
    },
    SearchBarContainer: {
        marginTop: 90,
        paddingHorizontal: 16,
        height: 330,
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "white",
        borderRadius: 12,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 7,
    },
    input: {
        flex: 1,
        height: 54,
        backgroundColor: '#fafafa',
        borderRadius: 0,
    },
    dropdown: {
        backgroundColor: '#fafafa',
    },
    picker: {
        height: 20,
        flex: 1,
    },
    button: {
        height: 50,
        justifyContent: 'center',
        marginTop: 2,
        backgroundColor: "#0E1013",
        borderRadius: 12
    },
    icon: {
        marginRight: 10,
    }
});

export default SearchBar;
