import { View, Text, TouchableOpacity, useWindowDimensions, Platform } from "react-native";
import { useRouter } from "expo-router";

export default function Skills() {
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const buttonWidth = screenWidth * 0.8; 
  const isWeb = Platform.OS === "web";

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "UI/UX Design"
  ];

  return (
    <View className="flex-1 bg-white p-4 items-center">
      <Text className="text-2xl font-bold mb-4 text-center">
        My Skills
      </Text>

      {skills.map((skill, index) => (
        <View
          key={index}
          className="bg-gray-100 p-4 rounded-lg mb-3 w-full"
          style={{ maxWidth: 600 }} 
        >
          <Text className="text-lg font-semibold">{skill}</Text>
        </View>
      ))}

      <TouchableOpacity
        style={{ width: buttonWidth }}
        className={`mt-6 bg-pink-400 p-3 rounded-lg ${isWeb ? "hover:bg-pink-600" : ""}`}
        onPress={() => router.back()}
      >
        <Text className="text-white text-center font-semibold">
          BACK
        </Text>
      </TouchableOpacity>
    </View>
  );
}