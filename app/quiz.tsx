import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'

const { height } = Dimensions.get('window')

export default function Quiz({}) {
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState(null)
  const router = useRouter()

  const correctIndex = 0

  const options = [
    "To identify market gaps and opportunities",
    "To copy competitors' strategies",
    "To discourage potential investors",
    "To ignore potential threats"
  ]

  const handleCheck = () => {
    if (selected === correctIndex) {
      setResult("correct")
    } else {
      setResult("wrong")
    }
  }

  return (
    <View style={{ flex: 1 }}>

      {/* TOP BLUE AREA */}
      <LinearGradient
        colors={['#0E2A47', '#142F55']}
        style={styles.topContainer}
      >
        <View style={styles.topRow}>
          <View style={styles.timerBox}>
            <Text style={{ color: '#fff', fontSize: 12 }}>0:59</Text>
          </View>

          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>

          <View style={styles.xpBox}>
            <Image
                source={require('../assets/images/Group 153.png')}
                style={{ width: 16, height: 16, marginRight: 5 }}
            />
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>30</Text>
            </View>
        </View>
      </LinearGradient>

      {/* WHITE CARD */}
      <View style={styles.card}>
        <Image
            source={require('../assets/images/undraw_questions_re_1fy7 1.png')}
            style={{
                width: 220,
                height: 160,
                resizeMode: 'contain',
                alignSelf: 'center',
                marginBottom: 20
            }}
        />
        <Text style={styles.question}>
          Why is understanding your competitive landscape essential for startup success?
        </Text>

        {options.map((item, index) => {
          const isSelected = selected === index

          return (
            <TouchableOpacity
              key={index}
              onPress={() => setSelected(index)}
              style={[
                styles.option,
                isSelected && styles.selectedOption
              ]}
            >
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          )
        })}

        <TouchableOpacity style={styles.checkBtn} onPress={handleCheck}>
          <Text style={{ color: '#fff', fontWeight: '600' }}>Check</Text>
        </TouchableOpacity>
      </View>

      {/* WRONG RESULT */}
      {result === "wrong" && (
        <View style={styles.wrongSheet}>
          <Text style={styles.wrongTitle}>Salah!</Text>
          <Text style={styles.wrongText}>
            Jawaban benar:
          </Text>
          <Text style={{ marginBottom: 20 }}>
            To identify market gaps and opportunities
          </Text>

          <TouchableOpacity
            style={styles.wrongBtn}
            onPress={() => {
              setResult(null)
              setSelected(null)
            }}
          >
            <Text style={{ color: '#fff' }}>Next</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* CORRECT RESULT */}
      {result === "correct" && (
        <View style={styles.correctSheet}>
          <Text style={styles.correctTitle}>Benar!</Text>

          <TouchableOpacity
            style={styles.correctBtn}
            onPress={() => router.push("/congratss")}
          >
            <Text style={{ color: '#fff' }}>Next</Text>
          </TouchableOpacity>
        </View>
      )}

    </View>
  )
}
const styles = StyleSheet.create({
  topContainer: {
    height: height * 0.25,
    paddingTop: 50,
    paddingHorizontal: 20
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  timerBox: {
    backgroundColor: '#2A4365',
    padding: 6,
    borderRadius: 8
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#2A4365',
    borderRadius: 10,
    marginHorizontal: 10
  },
  progressFill: {
    width: '40%',
    height: 6,
    backgroundColor: '#fff',
    borderRadius: 10
  },
  xpBox: {
    backgroundColor: '#F6AD55',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    flexDirection: 'row'
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: -60,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25
  },
  question: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 15
  },
  option: {
    backgroundColor: '#F3F4F6',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12
  },
  selectedOption: {
    borderWidth: 2,
    borderColor: '#16A34A'
  },
  optionText: {
    fontSize: 14
  },
  checkBtn: {
    backgroundColor: '#16A34A',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10
  },

  wrongSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FECACA',
    padding: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25
  },
  wrongTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5
  },
  wrongText: {
    marginBottom: 5
  },
  wrongBtn: {
    backgroundColor: '#DC2626',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center'
  },

  correctSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#BBF7D0',
    padding: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25
  },
  correctTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15
  },
  correctBtn: {
    backgroundColor: '#16A34A',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center'
  }
})