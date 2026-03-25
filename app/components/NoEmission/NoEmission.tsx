import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Dimensions,
  Animated,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as WebBrowser from 'expo-web-browser';
import { Asset } from 'expo-asset';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import RBSheet from "react-native-raw-bottom-sheet";
import { Colors } from 'style';

const { width } = Dimensions.get('window');
const RESULTS_KEY = 'STUDY_RESULTS_SUMMARY';

const StudyResultsScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [reportUri, setReportUri] = useState<string | null>(null);
  const [metrics, setMetrics] = useState({
    daysInStudy: 0,
    tasksCompleted: 0,
    tasksTotal: 0,
    missedTasks: 0,
    reportsThisWeek: 0,
    medicationTakenPercent: 0,
  });

  const detailsSheetRef = useRef<any>();
  const reportsSheetRef = useRef<any>();
  const notesSheetRef = useRef<any>();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(RESULTS_KEY);
        if (raw) {
          setMetrics(JSON.parse(raw));
        } else {
          const sample = {
            daysInStudy: 14,
            tasksCompleted: 12,
            tasksTotal: 14,
            missedTasks: 2,
            reportsThisWeek: 5,
            medicationTakenPercent: 85,
          };
          setMetrics(sample);
          await AsyncStorage.setItem(RESULTS_KEY, JSON.stringify(sample));
        }

        try {
          const asset = Asset.fromModule(require('../../../assets/pdf/MrJohnsonSoapNotesPDF.pdf'));
          await asset.downloadAsync();
          setReportUri(asset.uri);
        } catch (e) {
          setReportUri(null);
        }

      } catch (e) {
        console.warn('Failed to load study results', e);
      } finally {
        setLoading(false);
        // Trigger animations
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
        ]).start();
      }
    })();
  }, []);

  const onOpenReport = async () => {
    if (reportUri) {
      await WebBrowser.openBrowserAsync(reportUri);
    } else {
      Alert.alert('Report not available', 'A downloadable report is not available for this participant yet.');
    }
  };

  const onContactTeam = () => {
    (navigation as any).navigate('TeamScreen');
  };

  const onViewTasks = () => {
    (navigation as any).navigate('DoctorAssessment');
  };

  const completionRate = ((metrics.tasksCompleted / metrics.tasksTotal) * 100).toFixed(0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <Animated.View 
          style={[
            styles.headerSection,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]}
        >
          <LinearGradient
            colors={['#4A90E2', '#357ABD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.headerGradient}
          >
            <View style={styles.headerContent}>
              <Ionicons name="analytics-outline" size={40} color="#fff" />
              <Text style={styles.title}>Study Results</Text>
              <Text style={styles.subtitle}>Clinical Trial Summary</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Important Notice */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <View style={styles.noticeCard}>
            <View style={styles.noticeHeader}>
              <Ionicons name="information-circle" size={24} color="#FF9800" />
              <Text style={styles.noticeTitle}>Important Notice</Text>
            </View>
            <Text style={styles.noticeText}>
              These results are for research purposes only and are not medical advice. If you have urgent concerns, contact the study team or seek medical help.
            </Text>
          </View>
        </Animated.View>

        {/* Progress Overview Card */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <View style={styles.progressCard}>
            <Text style={styles.cardTitle}>Progress Overview</Text>
            
            <View style={styles.progressCircleContainer}>
              <View style={styles.progressCircle}>
                <Text style={styles.progressPercentage}>{completionRate}%</Text>
                <Text style={styles.progressLabel}>Complete</Text>
              </View>
              
              <View style={styles.progressStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{metrics.daysInStudy}</Text>
                  <Text style={styles.statLabel}>Days</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{metrics.tasksCompleted}/{metrics.tasksTotal}</Text>
                  <Text style={styles.statLabel}>Tasks</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity 
              onPress={() => detailsSheetRef.current?.open()}
              style={styles.detailsButton}
              accessibilityRole="button"
            >
              <Text style={styles.detailsButtonText}>View Details</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.AppColor} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Quick Stats Grid */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <View style={styles.statsGrid}>
            <TouchableOpacity 
              style={[styles.statCard, { backgroundColor: '#E3F2FD' }]}
              onPress={() => reportsSheetRef.current?.open()}
              accessibilityRole="button"
            >
              <LinearGradient
                colors={['#2196F3', '#1976D2']}
                style={styles.statIconContainer}
              >
                <Ionicons name="document-text" size={24} color="#fff" />
              </LinearGradient>
              <Text style={styles.statCardValue}>{metrics.reportsThisWeek}</Text>
              <Text style={styles.statCardLabel}>Reports This Week</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.statCard, { backgroundColor: '#F3E5F5' }]}
              onPress={() => reportsSheetRef.current?.open()}
              accessibilityRole="button"
            >
              <LinearGradient
                colors={['#9C27B0', '#7B1FA2']}
                style={styles.statIconContainer}
              >
                <Ionicons name="medical" size={24} color="#fff" />
              </LinearGradient>
              <Text style={styles.statCardValue}>{metrics.medicationTakenPercent}%</Text>
              <Text style={styles.statCardLabel}>Medication Adherence</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Action Cards */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <View style={styles.actionCard}>
            <View style={styles.actionHeader}>
              <Ionicons name="clipboard-outline" size={24} color={Colors.AppColor} />
              <Text style={styles.actionTitle}>Tasks & Activities</Text>
            </View>
            <Text style={styles.actionDescription}>
              Review your completed and pending study tasks
            </Text>
            <TouchableOpacity 
              onPress={onViewTasks}
              style={styles.primaryButton}
              accessibilityRole="button"
            >
              <Ionicons name="list" size={20} color="#fff" />
              <Text style={styles.primaryButtonText}>View All Tasks</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionCard}>
            <View style={styles.actionHeader}>
              <Ionicons name="download-outline" size={24} color="#3A7BD5" />
              <Text style={styles.actionTitle}>Download Report</Text>
            </View>
            <Text style={styles.actionDescription}>
              Get a comprehensive PDF summary of your study participation
            </Text>
            <TouchableOpacity 
              onPress={onOpenReport}
              style={[styles.primaryButton, { backgroundColor: '#3A7BD5' }]}
              accessibilityRole="button"
            >
              <Ionicons name="download" size={20} color="#fff" />
              <Text style={styles.primaryButtonText}>Download PDF</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionCard}>
            <View style={styles.actionHeader}>
              <Ionicons name="people-outline" size={24} color="#4CAF50" />
              <Text style={styles.actionTitle}>Study Team</Text>
            </View>
            <Text style={styles.actionDescription}>
              Have questions? Contact our dedicated study team
            </Text>
            <TouchableOpacity 
              onPress={onContactTeam}
              style={[styles.primaryButton, { backgroundColor: '#4CAF50' }]}
              accessibilityRole="button"
            >
              <Ionicons name="call" size={20} color="#fff" />
              <Text style={styles.primaryButtonText}>Contact Team</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Study Notes */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity 
            style={styles.notesCard}
            onPress={() => notesSheetRef.current?.open()}
            accessibilityRole="button"
          >
            <Ionicons name="document-text-outline" size={24} color="#607D8B" />
            <View style={styles.notesContent}>
              <Text style={styles.notesTitle}>Study Notes</Text>
              <Text style={styles.notesSubtitle}>Tap to view automated summary</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#B0BEC5" />
          </TouchableOpacity>
        </Animated.View>

      </ScrollView>

      {/* Bottom Sheet - Participation Details */}
      <RBSheet
        ref={detailsSheetRef}
        height={500}
        openDuration={250}
        customStyles={{
          wrapper: styles.sheetWrapper,
          container: styles.sheetContainer,
          draggableIcon: styles.sheetDraggable,
        }}
      >
        <View style={styles.sheetContent}>
          <Text style={styles.sheetTitle}>Participation Details</Text>
          
          <View style={styles.sheetRow}>
            <View style={styles.sheetIconWrapper}>
              <Ionicons name="calendar-outline" size={24} color={Colors.AppColor} />
            </View>
            <View style={styles.sheetRowContent}>
              <Text style={styles.sheetLabel}>Days in Study</Text>
              <Text style={styles.sheetValue}>{metrics.daysInStudy} days</Text>
            </View>
          </View>

          <View style={styles.sheetRow}>
            <View style={styles.sheetIconWrapper}>
              <Ionicons name="checkmark-done-outline" size={24} color="#4CAF50" />
            </View>
            <View style={styles.sheetRowContent}>
              <Text style={styles.sheetLabel}>Tasks Completed</Text>
              <Text style={styles.sheetValue}>{metrics.tasksCompleted} of {metrics.tasksTotal}</Text>
            </View>
          </View>

          <View style={styles.sheetRow}>
            <View style={styles.sheetIconWrapper}>
              <Ionicons name="close-circle-outline" size={24} color="#F44336" />
            </View>
            <View style={styles.sheetRowContent}>
              <Text style={styles.sheetLabel}>Missed Tasks</Text>
              <Text style={styles.sheetValue}>{metrics.missedTasks} tasks</Text>
            </View>
          </View>

          <View style={styles.sheetRow}>
            <View style={styles.sheetIconWrapper}>
              <Ionicons name="trending-up-outline" size={24} color="#FF9800" />
            </View>
            <View style={styles.sheetRowContent}>
              <Text style={styles.sheetLabel}>Completion Rate</Text>
              <Text style={styles.sheetValue}>{completionRate}%</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.sheetCloseButton}
            onPress={() => detailsSheetRef.current?.close()}
          >
            <Text style={styles.sheetCloseButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </RBSheet>

      {/* Bottom Sheet - Symptom Reports */}
      <RBSheet
        ref={reportsSheetRef}
        height={450}
        openDuration={250}
        customStyles={{
          wrapper: styles.sheetWrapper,
          container: styles.sheetContainer,
          draggableIcon: styles.sheetDraggable,
        }}
      >
        <View style={styles.sheetContent}>
          <Text style={styles.sheetTitle}>Symptom Reports</Text>
          <Text style={styles.sheetSubtitle}>
            Your symptom tracking and medication adherence
          </Text>

          <View style={styles.reportMetricCard}>
            <LinearGradient
              colors={['#2196F3', '#1976D2']}
              style={styles.reportMetricGradient}
            >
              <Ionicons name="document-text" size={32} color="#fff" />
              <View style={styles.reportMetricContent}>
                <Text style={styles.reportMetricValue}>{metrics.reportsThisWeek}</Text>
                <Text style={styles.reportMetricLabel}>Reports This Week</Text>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.reportMetricCard}>
            <LinearGradient
              colors={['#9C27B0', '#7B1FA2']}
              style={styles.reportMetricGradient}
            >
              <Ionicons name="medical" size={32} color="#fff" />
              <View style={styles.reportMetricContent}>
                <Text style={styles.reportMetricValue}>{metrics.medicationTakenPercent}%</Text>
                <Text style={styles.reportMetricLabel}>Medication Adherence</Text>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.sheetInfoBox}>
            <Ionicons name="information-circle-outline" size={20} color="#607D8B" />
            <Text style={styles.sheetInfoText}>
              Consistent reporting helps researchers track your progress and improve treatment outcomes.
            </Text>
          </View>

          <TouchableOpacity 
            style={styles.sheetCloseButton}
            onPress={() => reportsSheetRef.current?.close()}
          >
            <Text style={styles.sheetCloseButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </RBSheet>

      {/* Bottom Sheet - Study Notes */}
      <RBSheet
        ref={notesSheetRef}
        height={450}
        openDuration={250}
        customStyles={{
          wrapper: styles.sheetWrapper,
          container: styles.sheetContainer,
          draggableIcon: styles.sheetDraggable,
        }}
      >
        <View style={styles.sheetContent}>
          <Text style={styles.sheetTitle}>Study Notes</Text>
          
          <View style={styles.notesBox}>
            <Ionicons name="document-text" size={24} color={Colors.AppColor} />
            <Text style={styles.notesBoxText}>
              This summary is automatically generated based on your activity in the Clinical Trial app. All data is securely stored and used exclusively for research purposes.
            </Text>
          </View>

          <View style={styles.notesBox}>
            <Ionicons name="shield-checkmark" size={24} color="#4CAF50" />
            <Text style={styles.notesBoxText}>
              Your privacy is protected. Data is anonymized and follows strict research protocols approved by our institutional review board.
            </Text>
          </View>

          <TouchableOpacity 
            style={styles.sheetCloseButton}
            onPress={() => notesSheetRef.current?.close()}
          >
            <Text style={styles.sheetCloseButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </RBSheet>
    </SafeAreaView>
  );
};

export default StudyResultsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  scrollContent: {
    paddingBottom: 30,
  },
  headerSection: {
    marginBottom: 20,
  },
  headerGradient: {
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    marginTop: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#E3F2FD",
    marginTop: 4,
  },
  noticeCard: {
    backgroundColor: "#FFF8E1",
    borderLeftWidth: 4,
    borderLeftColor: "#FF9800",
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#E65100",
    marginLeft: 8,
  },
  noticeText: {
    fontSize: 14,
    color: "#5D4037",
    lineHeight: 20,
  },
  progressCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#263238",
    marginBottom: 16,
  },
  progressCircleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  progressCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E3F2FD',
    borderWidth: 8,
    borderColor: Colors.AppColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: 32,
    fontWeight: "800",
    color: Colors.AppColor,
  },
  progressLabel: {
    fontSize: 14,
    color: "#607D8B",
    marginTop: 4,
  },
  progressStats: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginLeft: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#263238",
  },
  statLabel: {
    fontSize: 14,
    color: "#607D8B",
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E0E0E0',
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    marginTop: 12,
  },
  detailsButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.AppColor,
    marginRight: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  statIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statCardValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#263238",
    marginBottom: 4,
  },
  statCardLabel: {
    fontSize: 12,
    color: "#607D8B",
    textAlign: 'center',
  },
  actionCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  actionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#263238",
    marginLeft: 12,
  },
  actionDescription: {
    fontSize: 14,
    color: "#607D8B",
    lineHeight: 20,
    marginBottom: 16,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.AppColor,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  notesCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  notesContent: {
    flex: 1,
    marginLeft: 12,
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#263238",
  },
  notesSubtitle: {
    fontSize: 14,
    color: "#607D8B",
    marginTop: 2,
  },
  
  // Bottom Sheet Styles
  sheetWrapper: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  sheetContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
  },
  sheetDraggable: {
    backgroundColor: '#BDBDBD',
    width: 40,
    height: 5,
    borderRadius: 3,
  },
  sheetContent: {
    flex: 1,
    paddingTop: 10,
  },
  sheetTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#263238",
    marginBottom: 8,
  },
  sheetSubtitle: {
    fontSize: 14,
    color: "#607D8B",
    marginBottom: 20,
  },
  sheetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  sheetIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  sheetRowContent: {
    flex: 1,
  },
  sheetLabel: {
    fontSize: 14,
    color: "#607D8B",
    marginBottom: 4,
  },
  sheetValue: {
    fontSize: 18,
    fontWeight: "600",
    color: "#263238",
  },
  reportMetricCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  reportMetricGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  reportMetricContent: {
    flex: 1,
  },
  reportMetricValue: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
  },
  reportMetricLabel: {
    fontSize: 14,
    color: "#E3F2FD",
    marginTop: 4,
  },
  sheetInfoBox: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 20,
    gap: 12,
  },
  sheetInfoText: {
    flex: 1,
    fontSize: 14,
    color: "#607D8B",
    lineHeight: 20,
  },
  notesBox: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    gap: 12,
  },
  notesBoxText: {
    flex: 1,
    fontSize: 14,
    color: "#607D8B",
    lineHeight: 20,
  },
  sheetCloseButton: {
    backgroundColor: Colors.AppColor,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 10,
  },
  sheetCloseButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});