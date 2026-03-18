import { View, Text, TouchableOpacity, Image, useWindowDimensions, Platform } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const profileSize = screenWidth * 0.25;
  const buttonWidth = screenWidth * 0.8;
  const isWeb = Platform.OS === "web";

  return (
    <View className="flex-1 items-center justify-center bg-white px-4">
      {/* Profile Image */}
      <Image
        source={require("../assets/images/profile.jpg")}
        style={{
          width: profileSize,
          height: profileSize,
          borderRadius: profileSize / 2,
        }}
        resizeMode="cover"
      />

      {/* Name */}
      <Text className="text-2xl font-bold text-blue-900 mt-4">
        Anna Jane B. Cordovilla
      </Text>

      {/* Role */}
      <Text className="text-gray-500 mb-6">
        UI Designer
      </Text>

      {/* View Projects Button */}
      <TouchableOpacity
        style={{ width: buttonWidth }}
        className={`bg-blue-500 px-6 py-3 rounded-lg mb-4 ${isWeb ? "hover:bg-purple-600" : ""}`}
        onPress={() => router.push("/projects")}
      >
        <Text className="text-white text-center font-semibold">
          View My Projects
        </Text>
      </TouchableOpacity>

      {/* Skills Button */}
      <TouchableOpacity
        style={{ width: buttonWidth }}
        className={`bg-pink-400 px-6 py-3 rounded-lg ${isWeb ? "hover:bg-purple-600" : ""}`}
        onPress={() => router.push("/skills")}
      >
        <Text className="text-white text-center font-semibold">
          My Skills
        </Text>
      </TouchableOpacity>
    </View>
  );
}