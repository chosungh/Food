import React, { useState, useEffect, useRef } from 'react';
import { View, Button, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Camera, CameraView } from 'expo-camera';
import { router } from 'expo-router'; 
import { Ionicons } from '@expo/vector-icons'

export default function CameraPage() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const cameraRef = useRef<CameraView | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const takePhoto = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      if (photo) {
        console.log('사진 URI:', photo.uri);
      }
    }
  };

  if (hasPermission === null) {
    return <Text>카메라 권한 요청 중...</Text>;
  }
  if (hasPermission === false) {
    return <Text>카메라 권한이 거부되었습니다.</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
        <View style={{position: 'absolute', top: 0, left: 0, zIndex: 10}}>
            <TouchableOpacity onPress={() => router.back()}> 
                <Ionicons name='arrow-back' size={24}/>
            </TouchableOpacity>
        </View>
        <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} />
        <View style={styles.buttonContainer}>
            <Button title="바코드 찍기" onPress={takePhoto} />
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    position: 'absolute',
    bottom: 50,
    alignSelf: 'center',
    backgroundColor: '#ffffffaa',
    padding: 10,
    borderRadius: 10,
  },
});