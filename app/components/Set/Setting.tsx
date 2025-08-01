import React from 'react';
import { View, Text, Image, Dimensions, ScrollView, TouchableOpacity, SafeAreaView, TextInput} from 'react-native';
import { Ionicons } from '@expo/vector-icons'
import { Stack } from "expo-router"; 
import { router } from 'expo-router';


const SettingPage = () => {

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView>
                <View style={{ width: '100%', padding: 20 }}>
                    <TouchableOpacity onPress={() => router.back()}> 
                        <Ionicons name='arrow-back' size={24}/>
                    </TouchableOpacity>
                </View>
                
                <View style={{ width:'100%', alignItems: 'center', gap : 20}}>
                    <Image source={{ uri: 'https://picsum.photos/400/200?random=1' }} style={{ width: Dimensions.get('window').width / 3, height: Dimensions.get('window').width / 3, borderRadius: 70 }} /> 
                    <Text>로그인 / 회원가입</Text>
                </View>
            </ScrollView>
            
        </SafeAreaView>
    )
}

export default SettingPage