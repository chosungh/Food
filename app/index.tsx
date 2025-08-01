import {Stack, useRouter, } from 'expo-router';
import { Modal, View, SafeAreaView, Text, ScrollView, Image, TouchableOpacity, Dimensions, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router'
import SettingPage from './components/Set/Setting';
import SignIn from './components/Sign/SignIn';
import CameraPage from './Camera';

export default function Index(): JSX.Element {

  const [isFirstLaunch, setIsFirstLaunch] = useState<null | boolean>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const toggle = () => {
    setIsOpen(prev => !prev); // 상태 토글
  };

  useEffect(() => {
    (async () => {
      const hasLaunched = await AsyncStorage.getItem('hasLaunched');
      if (hasLaunched === null) {
        await AsyncStorage.setItem('hasLaunched', 'true');
        setIsFirstLaunch(true);
      } else {
        setIsFirstLaunch(false);
      }
    })();
  }, []);

  if (isFirstLaunch === null) return <></>;


  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={{ flex: 1, alignItems: 'stretch', justifyContent: 'space-between', padding: 20 }}>
      
        <View style={{ alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row' }}>
          <TouchableOpacity>
            <View>
              <Image source={{ uri: 'https://picsum.photos/400/200?random=1' }} style={{ width: 50, height: 50, borderRadius: 42 }} />
              
            </View>
          </TouchableOpacity>
              
          <TouchableOpacity onPress={() => router.push('/components/Set/Setting')}>
            <Ionicons name='settings-outline' size={36} />
          </TouchableOpacity>
        </View>
        
        {/* 슬라이딩 */}
        <View>
          <Text>우리집 식재료</Text>
          <View style={{ width: '80%', height: '75%', backgroundColor: 'gray', borderRadius: 16 }}>
            <View style={{ width: '100%', height: '75%', backgroundColor: 'red', borderRadius: 16 }}>
              
            </View>
            <Text>
              afdakljd
            </Text>
          </View>
        </View>

        <View style={{
          position: 'absolute',
          bottom: 20,
          right: 20,
          zIndex: 10,
          width: 'auto',
          height: 'auto',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
        }}
        >

          {isOpen && (<TouchableOpacity style={styles.HiddenButton} onPress={() => router.push('/Camera')}
          >
            <Ionicons name='scan-outline' size={32} />
          </TouchableOpacity>)}
          

          {isOpen && (<TouchableOpacity style={styles.HiddenButton} onPress={() => setModalVisible(true)}>
            <Ionicons name='chatbubble-outline' size={32} />
          </TouchableOpacity>)}

          <TouchableOpacity style={{
            padding: 10,
            borderRadius: 50,
            backgroundColor: 'white',
            width: Dimensions.get('window').width / 6,
            height: Dimensions.get('window').width / 6,
            borderColor: '#c5c5c5',
            borderWidth: 1,
            alignItems: 'center',
            justifyContent: 'center'
          }} onPress={toggle}
          >
            {isOpen ? <Ionicons name='close-outline' size={40} /> : <Ionicons name='add-outline' size={40} />}
          </TouchableOpacity>
          
        </View>
        <Modal
          visible={modalVisible}
          transparent={true}
          animationType="fade" // 'slide' 또는 'none'도 가능
          onRequestClose={() => setModalVisible(false)} // Android back 버튼 대응
        >
          <View style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            paddingTop: 80,
            paddingBottom: 80,
            paddingLeft: 40,
            paddingRight: 40
          }}>
            <View style={{
              flex: 1,
              alignItems: 'stretch',
              justifyContent: 'center',
              borderRadius: 16,
              width: '100%',
              height: '100%',
              backgroundColor: 'white',
            }}>
              <View style={{ position: 'absolute',top: 0, left: 0, width: '100%', padding: 20 }}>
                    <TouchableOpacity onPress={() => setModalVisible(false)}> 
                        <Ionicons name='arrow-back' size={24}/>
                    </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        
        <View />
      </View>
    </SafeAreaView>

    
  );
}

const styles = StyleSheet.create({
  HiddenButton: {
    padding: 12,
    borderRadius: 50,
    backgroundColor: 'white',
    borderColor: '#c5c5c5',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
})
