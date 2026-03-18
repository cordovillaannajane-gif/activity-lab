import { View, Text, TouchableOpacity, useWindowDimensions, Platform } from "react-native";
import { useRouter } from "expo-router";

export default function Projects() {
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const buttonWidth = screenWidth * 0.8;
  const isWeb = Platform.OS === "web";

  const projects = [
    "BottleBot – Smart Recycling System",
    "Portfolio Website",
    "Task Manager App"
  ];

  return (
    <View className="flex-1 bg-white p-4 items-center">
      <Text className="text-2xl font-bold mb-4 text-center">
        My Projects
      </Text>

      {projects.map((project, index) => (
        <View
          key={index}
          className="bg-gray-100 p-4 rounded-lg mb-3 shadow w-full"
          style={{ maxWidth: 600 }}
        >
          <Text className="text-lg font-semibold">{project}</Text>
        </View>
      ))}

      <TouchableOpacity
        style={{ width: buttonWidth }}
        className={`mt-6 bg-blue-500 p-3 rounded-lg text-lg ${isWeb ? "hover:bg-blue-600" : ""}`}
        onPress={() => router.back()}
      >
        <Text className="text-white text-center font-semibold">
          BACK
        </Text>
      </TouchableOpacity>
    </View>
  );
}