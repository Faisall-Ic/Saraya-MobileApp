import React from 'react'
import { View, Text, TouchableOpacity, Image } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'

export default function Congrats() {
    const router = useRouter()
  return (
    <View style={{ flex: 1, backgroundColor: '#0E2A47' }}>

      {/* ===== BIRU ATAS ===== */}
      <LinearGradient
        colors={['#0E2A47', '#142F55']}
        style={{
          height: '45%',
          justifyContent: 'flex-end',
          alignItems: 'center'
        }}
      />

      {/* ===== PUTIH BAWAH ===== */}
      <View
        style={{
          flex: 1,
          backgroundColor: '#fff',
          borderTopLeftRadius: 35,
          borderTopRightRadius: 35,
          marginTop: -40,
          paddingTop: 120,
          alignItems: 'center'
        }}
      >

        <Text
          style={{
            fontSize: 28,
            color: '#FF3B3B',
            marginBottom: 10
          }}
        >
          Selamat!
        </Text>

        <Text
          style={{
            fontSize: 14,
            color: '#6B7280',
            marginBottom: 20
          }}
        >
          Kamu berhasil mendapatkan
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 40
          }}
        >
          <Image
            source={require('../assets/images/Group 153.png')}
            style={{
              width: 50,
              height: 50,
              resizeMode: 'contain',
              marginRight: 8
            }}
          />
          <Text
            style={{
              fontSize: 50,
              color: '#FACC15'
            }}
          >
            30
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => router.push('/level')}
          style={{
            backgroundColor: '#DC2626',
            paddingVertical: 15,
            paddingHorizontal: 60,
            borderRadius: 25,
            elevation: 5
          }}
        >
          <Text
            style={{
              color: '#fff',
              fontWeight: '600',
              fontSize: 16
            }}
          >
            Next Lesson
          </Text>
        </TouchableOpacity>
      </View>

      {/* ===== IMAGE FLOATING DI TENGAH ===== */}
      <Image
        source={require('../assets/images/undraw_winners_re_wr1l 1.png')}
        style={{
          position: 'absolute',
          top: '23%',
          alignSelf: 'center',
          width: 300,
          height: 240,
          resizeMode: 'contain'
        }}
      />

    </View>
  )
}