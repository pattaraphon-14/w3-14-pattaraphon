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

export default function Square() {
  const router = useRouter();

  const [width, setWidth] = useState(0);
  const [lenght, setLenght] = useState(0);
  const [area, setArea] = useState(0);

  function calSquare() {
    setArea(width * lenght);
  }

  return (
    <View style={styles.body}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.navigate("..")}
        >
          <FontAwesome6 name="chevron-left" size={18} />
          <Text style={styles.navText}>กลับหน้าแรก</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.navigate("/page3")}
        >
          <Text style={styles.navText}>ไปหน้า 3</Text>
          <FontAwesome6 name="angle-right" size={18} />
        </TouchableOpacity>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>

        <Text style={styles.textResult}>
          กว้าง {width} ซม.{"\n"}
          ยาว {lenght} ซม.{"\n"}
          พื้นที่ = {area} ตร.ซม.
        </Text>

        <TextInput
          value={width.toString()}
          onChangeText={(w) => setWidth(Number(w))}
          style={styles.textInput}
          placeholder="ความกว้าง (ซม.)"
          keyboardType="numeric"
        />

        <TextInput
          value={lenght.toString()}
          onChangeText={(l) => setLenght(Number(l))}
          style={styles.textInput}
          placeholder="ความยาว (ซม.)"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.button} onPress={calSquare}>
          <Text style={styles.buttonText}>คำนวณพื้นที่</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  navButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#ffffff",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    elevation: 2,
  },

  navText: {
    fontSize: 16,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    gap: 18,
    elevation: 4,
  },

  mainTitle: {
    fontSize: 28,
    fontWeight: "700",
  },

  textResult: {
    fontSize: 20,
    fontWeight: "500",
    textAlign: "center",
  },

  textInput: {
    width: "100%",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f9f9f9",
    fontSize: 16,
  },

  button: {
    marginTop: 10,
    backgroundColor: "#4ade80",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 14,
    elevation: 2,
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#065f46",
  },
});
