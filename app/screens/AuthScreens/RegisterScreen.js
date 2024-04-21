import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { Picker } from "@react-native-picker/picker";

const RegisterScreen = ({ navigation }) => {
    const { control, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log('Register Form submitted:', data);
    };

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.registerContainer}>
                <View style={styles.registerBox}>
                    <Text style={styles.title}>Create Account</Text>
                    <Controller
                        control={control}
                        render={({ field }) => (
                            <TextInput
                                style={styles.input}
                                placeholder="First Name"
                                onChangeText={field.onChange}
                                value={field.value}
                            />
                        )}
                        name="firstName"
                        rules={{ required: 'First Name is required' }}
                        defaultValue=""
                    />
                    <Text style={styles.error}>{errors.firstName && errors.firstName.message}</Text>

                    <Controller
                        control={control}
                        render={({ field }) => (
                            <TextInput
                                style={styles.input}
                                placeholder="Last Name"
                                onChangeText={field.onChange}
                                value={field.value}
                            />
                        )}
                        name="lastName"
                        rules={{ required: 'Last Name is required' }}
                        defaultValue=""
                    />
                    <Text style={styles.error}>{errors.lastName && errors.lastName.message}</Text>

                    <Controller
                        control={control}
                        render={({ field }) => (
                            <TextInput
                                style={styles.input}
                                placeholder="Email"
                                onChangeText={field.onChange}
                                value={field.value}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        )}
                        name="email"
                        rules={{ required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' } }}
                        defaultValue=""
                    />
                    <Text style={styles.error}>{errors.email && errors.email.message}</Text>

                    <Controller
                        control={control}
                        render={({ field }) => (
                            <TextInput
                                style={styles.input}
                                placeholder="Phone Number"
                                onChangeText={field.onChange}
                                value={field.value}
                                keyboardType="phone-pad"
                            />
                        )}
                        name="phone"
                        rules={{ required: 'Phone Number is required' }}
                        defaultValue=""
                    />
                    <Text style={styles.error}>{errors.phone && errors.phone.message}</Text>

                    <Controller
                        control={control}
                        render={({ field }) => (
                            <TextInput
                                style={styles.input}
                                placeholder="Password"
                                onChangeText={field.onChange}
                                value={field.value}
                                secureTextEntry={true}
                            />
                        )}
                        name="password"
                        rules={{ required: 'Password is required' }}
                        defaultValue=""
                    />
                    <Text style={styles.error}>{errors.password && errors.password.message}</Text>
                    <Controller
                        control={control}
                        name="gender"
                        rules={{ required: 'Gender is required' }}
                        render={({ field }) => (
                            <Picker
                                selectedValue={field.value}
                                onValueChange={field.onChange}
                                style={styles.input}
                            >
                                <Picker.Item label="Select Gender" value="" />
                                <Picker.Item label="Male" value="male" />
                                <Picker.Item label="Female" value="female" />
                                <Picker.Item label="Other" value="other" />
                            </Picker>
                        )}
                    />
                    {errors.gender && <Text style={styles.error}>{errors.gender.message}</Text>}

                    <View style={styles.checkboxContainer}>
                        <Controller
                            control={control}
                            render={({ field }) => (
                                <TouchableOpacity onPress={() => field.onChange(!field.value)} style={styles.checkbox}>
                                    {field.value && <View style={styles.checked} />}
                                </TouchableOpacity>
                            )}
                            name="agree"
                            defaultValue={false}
                            rules={{ required: 'Please accept the terms and conditions' }}
                        />
                        <Text style={styles.checkboxLabel}>I accept terms and conditions</Text>
                    </View>
                    <Text style={styles.error}>{errors.agree && errors.agree.message}</Text>

                    <TouchableOpacity onPress={handleSubmit(onSubmit)} style={styles.button}>
                        <Text style={styles.buttonText}>Submit</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    registerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingTop:12
    },
    registerBox: {
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 18,
        borderRadius: 15,
        paddingVertical: 20,
        width: "100%"
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    input: {
        height: 55,
        width: "auto",
        borderColor: '#F1F1FF',
        borderWidth: 1.5,
        borderRadius: 10,
        paddingHorizontal: 12,
        backgroundColor: "#F4F4F5",
        elevation: 2,
    },
    error: {
        color: 'red',
        marginTop: 3,
        marginBottom: 6,
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
    },
    checkbox: {
        height: 20,
        width: 20,
        borderWidth: 1,
        borderColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    checked: {
        height: 10,
        width: 10,
        backgroundColor: 'black',
        paddingTop: 10,
    },
    checkboxLabel: {
        fontSize: 16,
    },
    button: {
        backgroundColor: '#333333',
        padding: 15,
        borderRadius: 5,
        alignItems: 'center',
        marginBottom: 5,
    },
    buttonText: {
        color: 'white',
        fontSize: 20,
    },
});

export default RegisterScreen;
