import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from "react-native";
import RBSheet from "react-native-raw-bottom-sheet";
import navigationOptions from "./SpeechSummary.navigationOptions";

const { width } = Dimensions.get("window");

const MyConditionScreen = () => {
  const [lastUpdate] = useState("2 days ago");
  const [updateText, setUpdateText] = useState("");
  const bottomSheetRef = useRef(null);

  const symptoms = [
    { icon: "🧠", text: "Memory changes" },
    { icon: "🎯", text: "Focus or attention issues" },
    { icon: "📋", text: "Daily activity challenges" },
    { icon: "💭", text: "Mood or well-being changes" },
  ];

  const handleAddUpdate = () => {
    bottomSheetRef.current?.open();
  };

  const handleSubmitUpdate = () => {
    // Handle update submission logic here
    console.log("Update submitted:", updateText);
    setUpdateText("");
    bottomSheetRef.current?.close();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerIconContainer}>
            <Text style={styles.headerIcon}>🏥</Text>
          </View>
          <Text style={styles.title}>My Condition</Text>
          <Text style={styles.subtitle}>
            Information related to your clinical study
          </Text>
        </View>

        {/* Compliance Notice */}
        <View style={styles.infoBox}>
          <View style={styles.infoIconContainer}>
            <Text style={styles.infoIcon}>ℹ️</Text>
          </View>
          <Text style={styles.infoText}>
            This information is part of a research study and does not provide
            medical advice or diagnosis.
          </Text>
        </View>

        {/* Condition Overview */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>🔬</Text>
            <Text style={styles.cardTitle}>Condition Being Studied</Text>
          </View>
          <Text style={styles.cardText}>
            Memory and cognitive health related changes being observed during
            this clinical study.
          </Text>
        </View>

        {/* Symptoms Being Tracked */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>📊</Text>
            <Text style={styles.cardTitle}>Symptoms Being Tracked</Text>
          </View>

          {symptoms.map((symptom, index) => (
            <View key={index} style={styles.symptomItem}>
              <View style={styles.symptomIconContainer}>
                <Text style={styles.symptomIcon}>{symptom.icon}</Text>
              </View>
              <Text style={styles.symptomText}>{symptom.text}</Text>
            </View>
          ))}
        </View>

        {/* Participant Updates */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>📝</Text>
            <Text style={styles.cardTitle}>Your Updates</Text>
          </View>

          <View style={styles.updateInfoContainer}>
            <View style={styles.updateRow}>
              <Text style={styles.label}>Last update</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{lastUpdate}</Text>
              </View>
            </View>

            <View style={styles.updateRow}>
              <Text style={styles.label}>Total updates</Text>
              <Text style={styles.value}>12</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.button}
            onPress={handleAddUpdate}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>➕</Text>
            <Text style={styles.buttonText}>Add New Update</Text>
          </TouchableOpacity>
        </View>

        {/* Guidance */}
        <View style={styles.emergencyCard}>
          <View style={styles.emergencyHeader}>
            <Text style={styles.emergencyIcon}>⚠️</Text>
            <Text style={styles.emergencyTitle}>Important Note</Text>
          </View>
          <Text style={styles.emergencyText}>
            If you experience any concerning symptoms, please contact your
            Study Team or seek emergency care when necessary.
          </Text>
          <TouchableOpacity style={styles.emergencyButton} activeOpacity={0.8}>
            <Text style={styles.emergencyButtonText}>Contact Study Team</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Bottom Sheet */}
      <RBSheet
        ref={bottomSheetRef}
        height={480}
        openDuration={250}
        closeDuration={200}
        customStyles={{
          wrapper: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          },
          container: {
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingHorizontal: 20,
            paddingBottom: 40,
          },
          draggableIcon: {
            backgroundColor: "#D1D5DB",
            width: 40,
            height: 5,
            marginTop: 12,
          },
        }}
      >
        <View style={styles.bottomSheetContent}>
          <Text style={styles.bottomSheetTitle}>Add Update</Text>
          <Text style={styles.bottomSheetSubtitle}>
            Share information about your condition or symptoms
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>How are you feeling today?</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Describe your symptoms, changes, or observations..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={6}
              value={updateText}
              onChangeText={setUpdateText}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.bottomSheetButtons}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => bottomSheetRef.current?.close()}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmitUpdate}
              activeOpacity={0.8}
            >
              <Text style={styles.submitButtonText}>Submit Update</Text>
            </TouchableOpacity>
          </View>
        </View>
      </RBSheet>
    </SafeAreaView>
  );
};

MyConditionScreen.navigationOptions = navigationOptions;



export default MyConditionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F7FF",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    marginBottom: 20,
    alignItems: "center",
  },
  headerIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  headerIcon: {
    fontSize: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1565C0",
    marginBottom: 6,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  infoBox: {
    backgroundColor: "#FFF9E6",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "flex-start",
    borderLeftWidth: 4,
    borderLeftColor: "#F59E0B",
  },
  infoIconContainer: {
    marginRight: 12,
    marginTop: 2,
  },
  infoIcon: {
    fontSize: 20,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: "#78350F",
    lineHeight: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  cardIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: "600",
    color: "#1E293B",
    flex: 1,
  },
  cardText: {
    fontSize: 15,
    color: "#475569",
    lineHeight: 22,
  },
  symptomItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    marginBottom: 8,
  },
  symptomIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  symptomIcon: {
    fontSize: 18,
  },
  symptomText: {
    fontSize: 15,
    color: "#334155",
    flex: 1,
  },
  updateInfoContainer: {
    marginBottom: 16,
  },
  updateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  label: {
    fontSize: 15,
    color: "#64748B",
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },
  badge: {
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E40AF",
  },
  button: {
    backgroundColor: "#1E88E5",
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1E88E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  emergencyCard: {
    backgroundColor: "#FEF2F2",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  emergencyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  emergencyIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#991B1B",
  },
  emergencyText: {
    fontSize: 15,
    color: "#7F1D1D",
    lineHeight: 22,
    marginBottom: 16,
  },
  emergencyButton: {
    backgroundColor: "#DC2626",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  emergencyButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  bottomSpacing: {
    height: 20,
  },
  bottomSheetContent: {
    paddingTop: 20,
  },
  bottomSheetTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 6,
  },
  bottomSheetSubtitle: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 10,
  },
  textInput: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    color: "#1E293B",
    minHeight: 140,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  bottomSheetButtons: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#475569",
    fontSize: 16,
    fontWeight: "600",
  },
  submitButton: {
    flex: 1,
    backgroundColor: "#1E88E5",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#1E88E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});