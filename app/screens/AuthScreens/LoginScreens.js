import React from "react";
import { useForm, Controller } from "react-hook-form";
import { View, Text, TextInput, Button, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";

const LoginScreens = () => {
    const navigation = useNavigation();

    const { control, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log('login Form submitted:', data);
    };

    const handleForgotPassword = () => {
        // logic for forgot password
    };

    return (
        <View style={styles.loginContainer}>
            <View style={styles.loginBox}>
                <Text style={styles.title}>
                    Log In
                </Text>
                <Controller
                    control={control}
                    name="email"
                    rules={{ required: 'Email is required' }}
                    render={({ field }) => (
                        <TextInput
                            value={field.value}
                            onChangeText={field.onChange}
                            placeholder="Email Address"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            style={styles.input}
                        />
                    )}
                />
                {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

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
                <TouchableOpacity onPress={handleForgotPassword}>
                    <Text style={styles.forgotPassword}>Forgot password?</Text>
                </TouchableOpacity>
                {/* <Button title="Login" color="#333333" onPress={handleSubmit(onSubmit)} /> */}
                <TouchableOpacity onPress={handleSubmit(onSubmit)} style={styles.button}>
                    <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>
                <View style={styles.signup}>
                    <Text>Don't have an account?{' '}</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Registration')}>
                        <Text style={styles.signupLink}>Sign Up</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const screenHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
    loginContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: screenHeight,
        paddingHorizontal: 14,
    },
    loginBox: {
        width: '100%',
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 18,
        borderRadius: 15,
        paddingVertical: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    input: {
        height: 50,
        borderColor: '#F1F1FF',
        borderWidth: 1.5,
        marginTop: 12,
        paddingHorizontal: 12,
        backgroundColor: "#F4F4F5",
        borderRadius: 10,
        elevation: 2,
    },
    error: {
        color: 'red',
    },
    forgotPassword: {
        color: '#000000',
        marginBottom: 12,
        textAlign: 'right',
    },
    signup: {
        flexDirection:"row",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 10,
        color: '#11181C',
    },
    signupLink: {
        textDecorationLine: 'none',
    },
    linkTextHover: {
        textDecorationLine: 'underline',
    },
    button: {
        backgroundColor: '#333333',
        padding: 12,
        borderRadius: 5,
        alignItems: 'center',
        marginBottom: 5,
    },
    buttonText: {
        color: 'white',
        fontSize: 20,
    },
});

export default LoginScreens;
