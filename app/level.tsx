import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { ArrowLeft, Play, PlayCircle } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

export default function Level() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F4F4F4" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 20,
          }}
        >
          <TouchableOpacity onPress={() => router.push('/(tabs)')}>
            <ArrowLeft size={24} color="black" />
          </TouchableOpacity>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
                marginLeft: 90,
            }}
          >
            Explore Lesson
          </Text>
        </View>

        {/* CARD 1 */}
            <LinearGradient
                colors={["#BB1624", "#B83B5E"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  marginHorizontal: 20,
                  marginTop: 20,
                  borderRadius: 25,
                  padding: 20,
                  height: 190,
                  overflow: "hidden",
                  justifyContent: "center",
                }}
              >
                {/* CEWE ABSOLUTE BIAR GEDE */}
                <Image
                  source={require("../assets/images/2dba687dd3060833ee546a872da91eef95554099.png")}
                  style={{
                    position: "absolute",
                    left: -25,
                    bottom: 0,
                    width: 225,
                    height: 170,
                    resizeMode: "cover",
                  }}
                />
    
                {/* TEXT SIDE */}
                <View style={{ marginLeft: 130 }}>
                  <Text
                    style={{
                      color: "white",
                      fontSize: 16,
                      fontWeight: "700",
                    }}
                  >
                    Dasar Keuangan Bisnis
                  </Text>
    
                  <Text
                    style={{
                      color: "#FDEAEA",
                      fontSize: 11,
                      marginTop: 6,
                    }}
                  >
                    Sukses butuh perjuangan, jangan sendirian. Rina siap menemani, ayo lanjutkan belajar!
                  </Text>
    
                  <TouchableOpacity
                    onPress={() => router.push("/roadmap")}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Text style={{ color: "white", marginRight: 8, marginLeft : 50, marginTop : 40 }}>
                      Lanjut Belajar
                    </Text>
    
                    <View
                      style={{
                        backgroundColor: "white",
                        width: 28,
                        height: 28,
                        borderRadius: 16,
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop : 40
                      }}
                    >
                      <Play size={14} color="#B83B5E" />
                    </View>
                  </TouchableOpacity>
                </View>
            </LinearGradient>

        {/* CARD 2 */}
            <LinearGradient
                colors={["#FFBCC2", "#AA6369"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  marginHorizontal: 20,
                  marginTop: 20,
                  borderRadius: 25,
                  padding: 20,
                  height: 190,
                  overflow: "hidden",
                  justifyContent: "center",
                }}
              >
                {/* CEWE ABSOLUTE BIAR GEDE */}
                <Image
                  source={require("../assets/images/f9ba155f0da84d84b2b2e37fcf8eb4a7568f58ce.png")}
                  style={{
                    position: "absolute",
                    left: -50,
                    bottom: 0,
                    top: 15,
                    width: 280,
                    height: 230,
                    resizeMode: "cover",
                  }}
                />
    
                {/* TEXT SIDE */}
                <View style={{ marginLeft: 130 }}>
                  <Text
                    style={{
                      color: "white",
                      fontSize: 17,
                      fontWeight: "600",
                    }}
                  >
                    Cashflow
                  </Text>
    
                  <Text
                    style={{
                      color: "#FDEAEA",
                      fontSize: 11,
                      marginTop: 6,
                    }}
                  >
                    Sukses butuh perjuangan, jangan sendirian. Dina siap menemani, ayo lanjutkan belajar!
                  </Text>
    
                  <TouchableOpacity
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Text style={{ color: "white", marginRight: 8, marginLeft : 50, marginTop : 40 }}>
                      Mulai Belajar
                    </Text>
    
                    <View
                      style={{
                        backgroundColor: "white",
                        width: 28,
                        height: 28,
                        borderRadius: 16,
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop : 40
                      }}
                    >
                      <Play size={14} color="#B83B5E" />
                    </View>
                  </TouchableOpacity>
                </View>
            </LinearGradient>

        {/* CARD 3 */}
            <LinearGradient
                colors={["#D4C0C2", "#BF9196"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  marginHorizontal: 20,
                  marginTop: 20,
                  borderRadius: 25,
                  padding: 20,
                  height: 190,
                  overflow: "hidden",
                  justifyContent: "center",
                }}
              >
                {/* CEWE ABSOLUTE BIAR GEDE */}
                <Image
                  source={require("../assets/images/40032f0fe33de2d0d5146e655f27c9268995839d.png")}
                  style={{
                    position: "absolute",
                    left: -55,
                    bottom: 0,
                    top: 10,
                    width: 300,
                    height: 270,
                    resizeMode: "cover",
                  }}
                />
    
                {/* TEXT SIDE */}
                <View style={{ marginLeft: 130 }}>
                  <Text
                    style={{
                      color: "white",
                      fontSize: 17,
                      fontWeight: "600",
                    }}
                  >
                    Pajak Usaha
                  </Text>
    
                  <Text
                    style={{
                      color: "#FDEAEA",
                      fontSize: 11,
                      marginTop: 6,
                    }}
                  >
                    Sukses butuh perjuangan, jangan sendirian. Dina siap menemani, ayo lanjutkan belajar!
                  </Text>
    
                  <TouchableOpacity
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Text style={{ color: "white", marginRight: 8, marginLeft : 50, marginTop : 40 }}>
                      Mulai Belajar
                    </Text>
    
                    <View
                      style={{
                        backgroundColor: "white",
                        width: 28,
                        height: 28,
                        borderRadius: 16,
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop : 40
                      }}
                    >
                      <Play size={14} color="#B83B5E" />
                    </View>
                  </TouchableOpacity>
                </View>
            </LinearGradient>

        {/* CARD 4 */}
            <LinearGradient
                colors={["#A64E57", "#B27076"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  marginHorizontal: 20,
                  marginTop: 20,
                  borderRadius: 25,
                  padding: 20,
                  height: 190,
                  overflow: "hidden",
                  justifyContent: "center",
                }}
              >
                {/* CEWE ABSOLUTE BIAR GEDE */}
                <Image
                  source={require("../assets/images/1c464cafebbc942d76ad767a25863d8df5abe426.png")}
                  style={{
                    position: "absolute",
                    left: -50,
                    bottom: 0,
                    top: 15,
                    width: 280,
                    height: 255,
                    resizeMode: "cover",
                  }}
                />
    
                {/* TEXT SIDE */}
                <View style={{ marginLeft: 130 }}>
                  <Text
                    style={{
                      color: "white",
                      fontSize: 17,
                      fontWeight: "600",
                    }}
                  >
                    Investasi
                  </Text>
    
                  <Text
                    style={{
                      color: "#FDEAEA",
                      fontSize: 11,
                      marginTop: 6,
                    }}
                  >
                    Sukses butuh perjuangan, jangan sendirian. Dina siap menemani, ayo lanjutkan belajar!
                  </Text>
    
                  <TouchableOpacity
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Text style={{ color: "white", marginRight: 8, marginLeft : 50, marginTop : 40 }}>
                      Mulai Belajar
                    </Text>
    
                    <View
                      style={{
                        backgroundColor: "white",
                        width: 28,
                        height: 28,
                        borderRadius: 16,
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop : 40
                      }}
                    >
                      <Play size={14} color="#B83B5E" />
                    </View>
                  </TouchableOpacity>
                </View>
            </LinearGradient>

      </ScrollView>
    </SafeAreaView>
  );
}