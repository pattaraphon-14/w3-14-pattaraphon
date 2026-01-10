import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { FontAwesome6 } from "@expo/vector-icons";

export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>โปรแกรมคำนวณ</Text>
      <Text style={styles.subTitle}>เลือกเมนูที่ต้องการ</Text>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.navigate("/square")}
      >
        <FontAwesome6 name="vector-square" size={20} />
        <Text style={styles.textButton}>คำนวณพื้นที่สี่เหลี่ยม</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.navigate("/page3")}
      >
        <FontAwesome6 name="percent" size={20} />
        <Text style={styles.textButton}>คำนวณพื้นที่ผิวทรงกรวย</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 18,
  },

  mainTitle: {
    fontSize: 32,
    fontWeight: "700",
  },

  subTitle: {
    fontSize: 18,
    color: "#555",
    marginBottom: 20,
  },

  menuButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    width: "90%",
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    elevation: 3,
  },

  textButton: {
    fontSize: 20,
    fontWeight: "600",
  },
});
