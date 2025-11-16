import { useState } from "react";
import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity, Alert } from "react-native";

export default function Index() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<string | null>(null);
  const [image, setImage] = useState<any>(null);

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const hMeters = parseFloat(height) / 100;

    if (!w || !hMeters || hMeters <= 0) {
      Alert.alert("Erreur", "Veuillez saisir un poids et une taille valides.");
      return;
    }

    const bmiValue = w / (hMeters * hMeters);
    const rounded = Math.round((bmiValue + Number.EPSILON) * 100) / 100;
    setBmi(rounded.toFixed(2));

    if (bmiValue < 18.5) {
      setImage(require("../../assets/images/underweight.png"));
    } 
    else if (bmiValue < 25) {
      setImage(require("../../assets/images/normal.png"));
    } 
    else if (bmiValue < 30) {
      setImage(require("../../assets/images/overweight.png"));
    } 
    else if (bmiValue < 35) {
      setImage(require("../../assets/images/obesity.png"));
    } 
    else if (bmiValue < 40) {
      setImage(require("../../assets/images/obesity.png"));
    } 
    else {
      setImage(require("../../assets/images/extremely_obese.png"));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.statusBar} />
      <Text style={styles.title}>IMC For II-Master BDCC 1</Text>
      
      {/* Image "Quel est votre IMC" - Ajoutez votre image ici */}
        <Image 
          source={require("../../assets/images/quel_est_votre_imc.png")} 
          style={styles.topImage}
        />

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Poids</Text>
        <TextInput
          style={styles.input}
          placeholder="Entrez votre poids"
          placeholderTextColor="#999"
          keyboardType="numeric"
          onChangeText={setWeight}
          value={weight}
        />
        <Text style={styles.unit}>Kg</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Taille</Text>
        <TextInput
          style={styles.input}
          placeholder="Entrez votre taille"
          placeholderTextColor="#999"
          keyboardType="numeric"
          onChangeText={setHeight}
          value={height}
        />
        <Text style={styles.unit}>Cm</Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={calculateBMI}>
        <Text style={styles.btnText}>Calculer IMC</Text>
      </TouchableOpacity>

      {bmi && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>Votre IMC est: {bmi}</Text>
          {image && <Image source={image} style={styles.image} />}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#fff"
  },
  statusBar: {
    height: 50,
    backgroundColor: "#5e4b8b"
  },
  title: { 
    fontSize: 20, 
    fontWeight: "700",
    color: "#000",
    textAlign: "center",
    marginTop: 15,
    marginBottom: 15
  },
  topImage: {
    width: "60%",
    height: 50,
    resizeMode: "contain",
    marginBottom: 20,
    alignSelf: "center"
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 40,
    marginBottom: 25
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    width: 60
  },
  input: {
    flex: 1,
    borderBottomWidth: 2,
    borderBottomColor: "#5e4b8b",
    fontSize: 18,
    paddingVertical: 5,
    marginHorizontal: 15,
    textAlign: "center"
  },
  unit: {
    fontSize: 18,
    fontWeight: "500",
    color: "#333",
    width: 40
  },
  btn: { 
    backgroundColor: "#5e4b8b", 
    padding: 15, 
    borderRadius: 25,
    marginHorizontal: 40,
    marginTop: 20
  },
  btnText: { 
    color: "#fff", 
    textAlign: "center", 
    fontSize: 18,
    fontWeight: "600"
  },
  resultBox: { 
    marginTop: 30, 
    alignItems: "center" 
  },
  resultText: { 
    fontSize: 20, 
    fontWeight: "600",
    color: "#333"
  },
  image: { 
    width: 100, 
    height: 200, 
    marginTop: 20, 
    resizeMode: "contain" 
  }
});