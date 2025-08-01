import React from 'react';
import { View, Text, Image, Dimensions, ScrollView, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons'
import { Stack } from "expo-router"; 
import { router } from 'expo-router';
import SignUp from './SignUp';

const SignIn = () => {

    return (
        <SafeAreaView style={{flex : 1,padding: 40,}}>
        <View style={{flex:1, alignSelf: 'center', justifyContent: 'center', width: '100%', gap: 20}}>
            <TextInput style={{ width: '100%', height: 50, borderColor: 'black', borderWidth: 1, padding: 10}} />
            <TextInput style={{ width: '100%', height: 50, borderColor: 'black', borderWidth: 1, padding: 10 }} />
            <Text>
                아직 회원이 아니신가요?   <TouchableOpacity onPress={() => router.push('/components/Sign/SignUp')}><Text>회원가입</Text></TouchableOpacity>
            </Text>
        </View>

        <TouchableOpacity>
            <View style={{alignSelf: 'stretch', justifyContent: 'flex-end',width: '100%', backgroundColor: 'blue', padding: 20}}>
                <Text>로그인</Text>
            </View>
        </TouchableOpacity>
    </SafeAreaView>
        
    )
}

export default SignIn