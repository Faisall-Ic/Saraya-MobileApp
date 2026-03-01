import { useEffect } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Lesson() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/level");
  }, []);

  return <SafeAreaView style={{ flex: 1 }} />;
}