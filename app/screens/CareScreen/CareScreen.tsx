import React, { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import RBSheet from "react-native-raw-bottom-sheet";
import navigationOptions from "./CareScreen.navigationOptions";

const CarePlanScreen = () => {
  const taskBottomSheet = useRef();
  const medicationBottomSheet = useRef();
  const visitBottomSheet = useRef();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#EAF4FF" />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Care Plan</Text>
          <Text style={styles.subtitle}>
            Your study activities and daily guidance
          </Text>
        </View>

        {/* Compliance Notice */}
        <View style={styles.infoBox}>
          <View style={styles.infoIconContainer}>
            <Text style={styles.infoIcon}>ℹ️</Text>
          </View>
          <Text style={styles.infoText}>
            This care plan is part of a clinical research study and does not
            replace medical advice from your healthcare provider.
          </Text>
        </View>

        {/* Daily Tasks */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Today's Tasks</Text>
          
          <View style={styles.taskContainer}>
            <View style={styles.taskRow}>
              <View style={styles.taskLeft}>
                <View style={styles.taskIconPending}>
                  <Text style={styles.taskIconText}>📋</Text>
                </View>
                <Text style={styles.taskText}>Daily symptom check-in</Text>
              </View>
              <View style={styles.statusBadgePending}>
                <Text style={styles.statusTextPending}>Pending</Text>
              </View>
            </View>

            <View style={styles.taskRow}>
              <View style={styles.taskLeft}>
                <View style={styles.taskIconDone}>
                  <Text style={styles.taskIconText}>💊</Text>
                </View>
                <Text style={styles.taskText}>Medication log</Text>
              </View>
              <View style={styles.statusBadgeDone}>
                <Text style={styles.statusTextDone}>✓ Done</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => taskBottomSheet.current.open()}
          >
            <Text style={styles.primaryButtonText}>View All Tasks</Text>
          </TouchableOpacity>
        </View>

        {/* Medication Guidance */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Medication Guidance</Text>
            <Text style={styles.cardEmoji}>💊</Text>
          </View>
          <Text style={styles.cardText}>
            Please follow the instructions provided by your study team when
            taking study medication. Record whether medication was taken or
            missed.
          </Text>

          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => medicationBottomSheet.current.open()}
          >
            <Text style={styles.secondaryButtonText}>Open Medication Log</Text>
          </TouchableOpacity>
        </View>

        {/* Study Visits */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Upcoming Study Visits</Text>
            <Text style={styles.cardEmoji}>📅</Text>
          </View>

          <View style={styles.visitCard}>
            <View style={styles.row}>
              <Text style={styles.label}>Next visit</Text>
              <Text style={styles.value}>Feb 5, 2026</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <Text style={styles.label}>Location</Text>
              <Text style={styles.value}>Study Clinic</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.outlineButton}
            onPress={() => visitBottomSheet.current.open()}
          >
            <Text style={styles.outlineButtonText}>View Details</Text>
          </TouchableOpacity>
        </View>

        {/* Support Guidance */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Support & Guidance</Text>
            <Text style={styles.cardEmoji}>🆘</Text>
          </View>
          <Text style={styles.cardText}>
            If you have questions or feel unwell, please contact your Study Team.
            For emergencies, call local emergency services.
          </Text>

          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Contact Study Team</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Task Details Bottom Sheet */}
      <RBSheet
        ref={taskBottomSheet}
        height={500}
        openDuration={250}
        customStyles={{
          container: styles.bottomSheetContainer,
          wrapper: styles.bottomSheetWrapper,
          draggableIcon: styles.draggableIcon,
        }}
      >
        <View style={styles.bottomSheetContent}>
          <Text style={styles.bottomSheetTitle}>All Tasks</Text>
          
          <View style={styles.bottomSheetTask}>
            <View style={styles.taskIconPending}>
              <Text style={styles.taskIconText}>📋</Text>
            </View>
            <View style={styles.taskInfo}>
              <Text style={styles.bottomSheetTaskTitle}>Daily symptom check-in</Text>
              <Text style={styles.bottomSheetTaskDesc}>Complete your daily symptom assessment</Text>
              <Text style={styles.bottomSheetTaskTime}>Due: 8:00 PM today</Text>
            </View>
          </View>

          <View style={styles.bottomSheetTask}>
            <View style={styles.taskIconDone}>
              <Text style={styles.taskIconText}>💊</Text>
            </View>
            <View style={styles.taskInfo}>
              <Text style={styles.bottomSheetTaskTitle}>Medication log</Text>
              <Text style={styles.bottomSheetTaskDesc}>Record medication intake</Text>
              <Text style={styles.bottomSheetTaskTimeCompleted}>Completed at 9:30 AM</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.bottomSheetButton}
            onPress={() => taskBottomSheet.current.close()}
          >
            <Text style={styles.bottomSheetButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </RBSheet>

      {/* Medication Bottom Sheet */}
      <RBSheet
        ref={medicationBottomSheet}
        height={500}
        openDuration={250}
        customStyles={{
          container: styles.bottomSheetContainer,
          wrapper: styles.bottomSheetWrapper,
          draggableIcon: styles.draggableIcon,
        }}
      >
        <View style={styles.bottomSheetContent}>
          <Text style={styles.bottomSheetTitle}>Medication Log</Text>
          
          <View style={styles.medicationItem}>
            <Text style={styles.medicationName}>Study Medication A</Text>
            <Text style={styles.medicationDose}>Dosage: 50mg</Text>
            <Text style={styles.medicationTime}>Time: 9:00 AM & 9:00 PM</Text>
            
            <View style={styles.medicationStatus}>
              <View style={styles.medicationStatusItem}>
                <Text style={styles.medicationStatusLabel}>Morning</Text>
                <View style={styles.statusBadgeDone}>
                  <Text style={styles.statusTextDone}>✓ Taken</Text>
                </View>
              </View>
              <View style={styles.medicationStatusItem}>
                <Text style={styles.medicationStatusLabel}>Evening</Text>
                <View style={styles.statusBadgePending}>
                  <Text style={styles.statusTextPending}>Pending</Text>
                </View>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.bottomSheetPrimaryButton}>
            <Text style={styles.primaryButtonText}>Log Medication</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.bottomSheetSecondaryButton}
            onPress={() => medicationBottomSheet.current.close()}
          >
            <Text style={styles.secondaryButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </RBSheet> 

      {/* Visit Details Bottom Sheet */}
      <RBSheet
        ref={visitBottomSheet}
        height={600}
        openDuration={250}
        customStyles={{
          container: styles.bottomSheetContainer,
          wrapper: styles.bottomSheetWrapper,
          draggableIcon: styles.draggableIcon,
        }}
      >
        <ScrollView style={styles.bottomSheetContent}>
          <Text style={styles.bottomSheetTitle}>Visit Details</Text>
          
          <View style={styles.visitDetailCard}>
            <View style={styles.visitDetailRow}>
              <Text style={styles.visitDetailLabel}>Date</Text>
              <Text style={styles.visitDetailValue}>Feb 5, 2026</Text>
            </View>
            <View style={styles.visitDetailRow}>
              <Text style={styles.visitDetailLabel}>Time</Text>
              <Text style={styles.visitDetailValue}>10:00 AM</Text>
            </View>
            <View style={styles.visitDetailRow}>
              <Text style={styles.visitDetailLabel}>Location</Text>
              <Text style={styles.visitDetailValue}>Study Clinic</Text>
            </View>
            <View style={styles.visitDetailRow}>
              <Text style={styles.visitDetailLabel}>Address</Text>
              <Text style={styles.visitDetailValue}>123 Medical Center Dr</Text>
            </View>
            <View style={styles.visitDetailRow}>
              <Text style={styles.visitDetailLabel}>Duration</Text>
              <Text style={styles.visitDetailValue}>~2 hours</Text>
            </View>
          </View>

          <View style={styles.visitNotes}>
            <Text style={styles.visitNotesTitle}>What to bring:</Text>
            <Text style={styles.visitNotesText}>• Photo ID</Text>
            <Text style={styles.visitNotesText}>• Insurance card</Text>
            <Text style={styles.visitNotesText}>• List of current medications</Text>
          </View>

          <TouchableOpacity 
            style={styles.bottomSheetButton}
            onPress={() => visitBottomSheet.current.close()}
          >
            <Text style={styles.bottomSheetButtonText}>Close</Text>
          </TouchableOpacity>
        </ScrollView>
      </RBSheet>
    </SafeAreaView>
  );
};

CarePlanScreen.navigationOptions = navigationOptions;


export default CarePlanScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF4FF",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1E88E5",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: "#607D8B",
    lineHeight: 22,
  },
  infoBox: {
    backgroundColor: "#FFF3E0",
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    flexDirection: "row",
    alignItems: "flex-start",
    shadowColor: "#FB8C00",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  infoIconContainer: {
    marginRight: 12,
  },
  infoIcon: {
    fontSize: 20,
  },
  infoText: {
    fontSize: 14,
    color: "#5D4037",
    lineHeight: 20,
    flex: 1,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#263238",
  },
  cardEmoji: {
    fontSize: 24,
  },
  cardText: {
    fontSize: 15,
    color: "#546E7A",
    lineHeight: 22,
    marginBottom: 16,
  },
  taskContainer: {
    marginBottom: 16,
  },
  taskRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  taskLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  taskIconPending: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFF9E6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  taskIconDone: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  taskIconText: {
    fontSize: 18,
  },
  taskText: {
    fontSize: 16,
    color: "#37474F",
    flex: 1,
  },
  statusBadgePending: {
    backgroundColor: "#FFF9E6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FFD54F",
  },
  statusTextPending: {
    fontSize: 13,
    color: "#F57F17",
    fontWeight: "600",
  },
  statusBadgeDone: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#81C784",
  },
  statusTextDone: {
    fontSize: 13,
    color: "#2E7D32",
    fontWeight: "600",
  },
  visitCard: {
    backgroundColor: "#F5F9FF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  label: {
    fontSize: 15,
    color: "#607D8B",
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E88E5",
  },
  divider: {
    height: 1,
    backgroundColor: "#E3F2FD",
    marginVertical: 4,
  },
  primaryButton: {
    backgroundColor: "#1E88E5",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#1E88E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    backgroundColor: "#E3F2FD",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#1E88E5",
    fontSize: 16,
    fontWeight: "700",
  },
  outlineButton: {
    backgroundColor: "transparent",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#1E88E5",
  },
  outlineButtonText: {
    color: "#1E88E5",
    fontSize: 16,
    fontWeight: "700",
  },
  bottomSpacer: {
    height: 20,
  },
  // Bottom Sheet Styles
  bottomSheetContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 20,
  },
  bottomSheetWrapper: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  draggableIcon: {
    backgroundColor: "#BDBDBD",
    width: 40,
    height: 5,
    borderRadius: 3,
  },
  bottomSheetContent: {
    padding: 24,
  },
  bottomSheetTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#263238",
    marginBottom: 20,
  },
  bottomSheetTask: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#F5F9FF",
    borderRadius: 12,
    marginBottom: 12,
  },
  taskInfo: {
    flex: 1,
    marginLeft: 12,
  },
  bottomSheetTaskTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#263238",
    marginBottom: 4,
  },
  bottomSheetTaskDesc: {
    fontSize: 14,
    color: "#607D8B",
    marginBottom: 4,
  },
  bottomSheetTaskTime: {
    fontSize: 13,
    color: "#F57F17",
    fontWeight: "500",
  },
  bottomSheetTaskTimeCompleted: {
    fontSize: 13,
    color: "#2E7D32",
    fontWeight: "500",
  },
  bottomSheetButton: {
    backgroundColor: "#E3F2FD",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 16,
  },
  bottomSheetButtonText: {
    color: "#1E88E5",
    fontSize: 16,
    fontWeight: "700",
  },
  bottomSheetPrimaryButton: {
    backgroundColor: "#1E88E5",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  bottomSheetSecondaryButton: {
    backgroundColor: "#E3F2FD",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  medicationItem: {
    backgroundColor: "#F5F9FF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  medicationName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#263238",
    marginBottom: 8,
  },
  medicationDose: {
    fontSize: 14,
    color: "#607D8B",
    marginBottom: 4,
  },
  medicationTime: {
    fontSize: 14,
    color: "#607D8B",
    marginBottom: 12,
  },
  medicationStatus: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 8,
  },
  medicationStatusItem: {
    alignItems: "center",
  },
  medicationStatusLabel: {
    fontSize: 13,
    color: "#607D8B",
    marginBottom: 6,
  },
  visitDetailCard: {
    backgroundColor: "#F5F9FF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  visitDetailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E3F2FD",
  },
  visitDetailLabel: {
    fontSize: 15,
    color: "#607D8B",
    fontWeight: "500",
  },
  visitDetailValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E88E5",
  },
  visitNotes: {
    backgroundColor: "#FFF3E0",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  visitNotesTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#5D4037",
    marginBottom: 8,
  },
  visitNotesText: {
    fontSize: 14,
    color: "#5D4037",
    marginVertical: 4,
  },
});