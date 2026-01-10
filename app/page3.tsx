import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";

export default function ConeSurface() {
  const router = useRouter();

  const [radius, setRadius] = useState("");
  const [slant, setSlant] = useState("");
  const [area, setArea] = useState(0);

  function calSurfaceArea() {
    const r = Number(radius);
    const l = Number(slant);

    if (r > 0 && l > 0) {
      const result = Math.PI * r * (r + l);
      setArea(result);
    } else {
      setArea(0);
    }
  }

  return (
    <View style={styles.body}>
      {/* ปุ่มกลับ */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.navigate("..")}
      >
        <FontAwesome6 name="chevron-left" size={18} />
        <Text style={styles.backText}>กลับหน้าแรก</Text>
      </TouchableOpacity>

      <View style={styles.container}>
        <Text style={styles.title}>คำนวณพื้นที่ผิวทรงกรวย</Text>

        <Text style={styles.formula}>
          สูตร: π × r × (r + l)
        </Text>

        <TextInput
          value={radius}
          onChangeText={setRadius}
          keyboardType="numeric"
          style={styles.input}
          placeholder="รัศมีฐาน (r)"
        />

        <TextInput
          value={slant}
          onChangeText={setSlant}
          keyboardType="numeric"
          style={styles.input}
          placeholder="ความยาวเส้นเอียง (l)"
        />

        <TouchableOpacity style={styles.button} onPress={calSurfaceArea}>
          <Text style={styles.buttonText}>คำนวณ</Text>
        </TouchableOpacity>

        <Text style={styles.result}>
          พื้นที่ผิว = {area.toFixed(2)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    padding: 20,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
  },
  container: {
    flex: 1,
    alignItems: "center",
    gap: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
  },
  formula: {
    fontSize: 16,
    color: "#555",
  },
  input: {
    width: "85%",
    padding: 14,
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: "#f2f2f2",
  },
  button: {
    backgroundColor: "#e0e0e0",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
  },
  result: {
    fontSize: 22,
    fontWeight: "600",
    marginTop: 10,
  },
});
