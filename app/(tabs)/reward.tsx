import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'

export default function Reward() {
  const [showModal, setShowModal] = useState(false)

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ flex: 1, backgroundColor: '#F3F4F6' }}>

        {/* ===== HEADER BIRU ===== */}
        <LinearGradient
          colors={['#0E2A47', '#142F55']}
          style={{
            paddingTop: 50,
            paddingBottom: 40,
            borderBottomLeftRadius: 40,
            borderBottomRightRadius: 40,
            alignItems: 'center'
          }}
        >
          <Text style={{ color: '#fff', fontSize: 18, marginBottom: 20 }}>
            Reward
          </Text>

          <View
            style={{
              backgroundColor: '#1F3A5F',
              paddingVertical: 20,
              paddingHorizontal: 60,
              borderRadius: 20,
              alignItems: 'center'
            }}
          >
            <Text style={{ color: '#A5B4FC', fontSize: 12 }}>
              Koin Kamu
            </Text>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={{
                  color: '#fff',
                  fontSize: 28,
                  fontWeight: 'bold',
                  marginRight: 8
                }}
              >
                200
              </Text>

              <Image
                source={require('../../assets/images/1b566dba73e4d7c5be92d3a2d34023e65f539ff1.png')}
                style={{ width: 26, height: 26 }}
              />
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setShowModal(true)}
            style={{
              backgroundColor: '#F59E0B',
              marginTop: 15,
              paddingHorizontal: 40,
              paddingVertical: 10,
              borderRadius: 20
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>
              Klaim Hadiah
            </Text>
          </TouchableOpacity>

          <Text style={{ color: '#E5E7EB', fontSize: 12, marginTop: 10 }}>
            Ikuti tantangan dan dapatkan hadiahnya!
          </Text>
        </LinearGradient>

        {/* ===== CONTENT ===== */}
        <View style={{ padding: 20 }}>

          {/* Tantangan Harian */}
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 20,
              padding: 20,
              marginBottom: 20,
              elevation: 3
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: 10
              }}
            >
              <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
                Tantangan Harian
              </Text>

              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image
                  source={require('../../assets/images/Group 153.png')}
                  style={{ width: 18, height: 18, marginRight: 5 }}
                />
                <Text style={{ marginRight: 10 }}>50</Text>

                <Image
                  source={require('../../assets/images/1b566dba73e4d7c5be92d3a2d34023e65f539ff1.png')}
                  style={{ width: 18, height: 18, marginRight: 5 }}
                />
                <Text>1</Text>
              </View>
            </View>

            {/* Progress Item */}
            {['Dapatkan 30 XP', 'Selesaikan 10 pertanyaan kuis', 'Belajar selama 5 menit'].map((item, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: '#F3F4F6',
                  padding: 15,
                  borderRadius: 15,
                  marginBottom: 15
                }}
              >
                <Text style={{ marginBottom: 8 }}>{item}</Text>

                <View
                  style={{
                    height: 8,
                    backgroundColor: '#E5E7EB',
                    borderRadius: 10
                  }}
                >
                  <View
                    style={{
                      width: index === 0 ? '100%' : '60%',
                      height: 8,
                      backgroundColor: '#DC2626',
                      borderRadius: 10
                    }}
                  />
                </View>
              </View>
            ))}
          </View>

          {/* Kuis Mingguan */}
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 20,
              padding: 20,
              elevation: 3
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: 10
              }}
            >
              <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
                Kuis Mingguan
              </Text>

              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image
                  source={require('../../assets/images/Group 153.png')}
                  style={{ width: 18, height: 18, marginRight: 5 }}
                />
                <Text>150</Text>
              </View>
            </View>

            <View
              style={{
                backgroundColor: '#F3F4F6',
                padding: 15,
                borderRadius: 15,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <Text>Ikut kuis, dapatkan tambahan XP</Text>

              <View
                style={{
                  backgroundColor: '#F59E0B',
                  paddingHorizontal: 15,
                  paddingVertical: 5,
                  borderRadius: 10,
                  flexDirection: 'row',
                  alignItems: 'center'
                }}
              >
                <Image
                  source={require('../../assets/images/1b566dba73e4d7c5be92d3a2d34023e65f539ff1.png')}
                  style={{ width: 16, height: 16, marginRight: 5 }}
                />
                <Text>10</Text>
              </View>
            </View>
          </View>
        </View>
        

        {/* ===== MODAL ===== */}
        <Modal transparent visible={showModal} animationType="fade">
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.6)',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <View
              style={{
                backgroundColor: '#fff',
                width: '80%',
                padding: 30,
                borderRadius: 20,
                alignItems: 'center'
              }}
            >
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                style={{
                  position: 'absolute',
                  top: -10,
                  right: -10,
                  backgroundColor: '#DC2626',
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>X</Text>
              </TouchableOpacity>

              <Text style={{ textAlign: 'center', color: '#6B7280', fontSize: 18 }}>
                Saat ini kamu belum dapat klaim hadiah, selesaikan lesson dan raih 3 besar leaderboard bulan ini untuk dapatkan hadiah!
              </Text>
            </View>
          </View>
        </Modal>

      </View>
    </ScrollView>
  )
}