import React, { useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  StatusBar,
  Image,
  FlatList,
  Platform,
} from "react-native";
import RawBottomSheet from "react-native-raw-bottom-sheet";

import navigationOptions from "./CareScreen.navigationOptions";

const { width, height } = Dimensions.get("window");
const isTablet = width >= 768;

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const carePlans = [
  {
    id: "1",
    title: "Morning Routine",
    category: "Daily Living",
    status: "Active",
    progress: 72,
    nextSession: "Today, 8:00 AM",
    therapist: "Dr. Sarah Mills",
    color: "#5E9FFF",
    accent: "#EEF4FF",
    icon: "☀️",
    goals: [
      { id: "g1", text: "Independent teeth brushing", done: true },
      { id: "g2", text: "Dress with minimal prompts", done: true },
      { id: "g3", text: "Prepare simple breakfast", done: false },
      { id: "g4", text: "Organize school bag", done: false },
    ],
    notes:
      "Ethan has shown significant improvement in the morning routine. He can now brush teeth independently 4 out of 5 days. Continue using visual schedule cards for dressing.",
    sessions: 24,
    totalGoals: 4,
    completedGoals: 2,
  },
  {
    id: "2",
    title: "Social Skills",
    category: "Communication",
    status: "Active",
    progress: 55,
    nextSession: "Tomorrow, 3:00 PM",
    therapist: "Ms. Priya Sharma",
    color: "#FF7A5C",
    accent: "#FFF2EF",
    icon: "🤝",
    goals: [
      { id: "g5", text: "Initiate greetings with peers", done: true },
      { id: "g6", text: "Take turns in conversation", done: false },
      { id: "g7", text: "Recognize basic emotions", done: true },
      { id: "g8", text: "Join group play activities", done: false },
    ],
    notes:
      "Working on eye contact during structured play. Priya recommends role-playing activities at home. Ethan responds well to animated videos about emotions.",
    sessions: 18,
    totalGoals: 4,
    completedGoals: 2,
  },
  {
    id: "3",
    title: "Sensory Integration",
    category: "Occupational Therapy",
    status: "Active",
    progress: 40,
    nextSession: "Wed, 11:00 AM",
    therapist: "Dr. James Kolawole",
    color: "#6ECFA8",
    accent: "#EDFAF4",
    icon: "🌿",
    goals: [
      { id: "g9", text: "Tolerate textured foods", done: false },
      { id: "g10", text: "Manage noise sensitivity", done: true },
      { id: "g11", text: "Engage with sand/water play", done: false },
      { id: "g12", text: "Wear different fabric types", done: false },
    ],
    notes:
      "Sensory diet introduced last month. Weighted blanket at bedtime is working well. Still avoiding textures on hands. Continue desensitization protocol.",
    sessions: 12,
    totalGoals: 4,
    completedGoals: 1,
  },
  {
    id: "4",
    title: "Academic Support",
    category: "Education",
    status: "Paused",
    progress: 88,
    nextSession: "Pending reschedule",
    therapist: "Ms. Lindiwe Dube",
    color: "#B48BFF",
    accent: "#F5F0FF",
    icon: "📚",
    goals: [
      { id: "g13", text: "Read 3-word sentences", done: true },
      { id: "g14", text: "Complete 10-piece puzzle", done: true },
      { id: "g15", text: "Write first name", done: true },
      { id: "g16", text: "Identify numbers 1–20", done: false },
    ],
    notes:
      "Excellent progress on reading and puzzles. Lindiwe suggests introducing number games using physical blocks. Session paused due to school holiday schedule.",
    sessions: 30,
    totalGoals: 4,
    completedGoals: 3,
  },
];

const upcomingSessions = [
  { id: "s1", plan: "Morning Routine", therapist: "Dr. Sarah Mills", time: "Today 8:00 AM", color: "#5E9FFF" },
  { id: "s2", plan: "Social Skills", therapist: "Ms. Priya Sharma", time: "Tomorrow 3:00 PM", color: "#FF7A5C" },
  { id: "s3", plan: "Sensory Integration", therapist: "Dr. James Kolawole", time: "Wed 11:00 AM", color: "#6ECFA8" },
];

// ─── PROGRESS RING ────────────────────────────────────────────────────────────
const ProgressRing = ({ progress, size = 56, color = "#5E9FFF", strokeWidth = 5 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = (progress / 100) * circumference;

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      {/* Background ring */}
      <View
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: "#F0F0F0",
        }}
      />
      {/* Progress arc (approximation using border trick) */}
      <View
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: color,
          borderRightColor: progress > 75 ? color : "transparent",
          borderBottomColor: progress > 50 ? color : "transparent",
          borderLeftColor: progress > 25 ? color : "transparent",
          transform: [{ rotate: "-90deg" }],
          opacity: 0.9,
        }}
      />
      <Text style={{ fontSize: isTablet ? 13 : 10, fontWeight: "700", color: "#2D2D2D" }}>
        {progress}%
      </Text>
    </View>
  );
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
const CarePlanScreen = () => {
  const bottomSheetRef = useRef(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activeTab, setActiveTab] = useState("goals"); // goals | notes | sessions

  const openDetail = (plan) => {
    setSelectedPlan(plan);
    setActiveTab("goals");
    bottomSheetRef.current?.open();
  };

  // ── Tablet Layout: 2-column grid ──────────────────────────────────────────
  const renderTabletGrid = () => {
    const rows = [];
    for (let i = 0; i < carePlans.length; i += 2) {
      rows.push(
        <View key={i} style={styles.tabletRow}>
          <TabletCard plan={carePlans[i]} onPress={openDetail} />
          {carePlans[i + 1] && <TabletCard plan={carePlans[i + 1]} onPress={openDetail} />}
        </View>
      );
    }
    return rows;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />

      {/* ── Header ────────────────────────────────────────────────────────── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSub}>Autism Care</Text>
          <Text style={styles.headerTitle}>Care Plans</Text>
        </View>
        <View style={styles.avatarWrap}>
          <Text style={styles.avatarText}>E</Text>
          <View style={styles.avatarBadge} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Summary Bar ──────────────────────────────────────────────────── */}
        <View style={styles.summaryBar}>
          {[
            { label: "Active Plans", value: "3", color: "#5E9FFF" },
            { label: "Goals Met", value: "8/16", color: "#6ECFA8" },
            { label: "Sessions", value: "84", color: "#FF7A5C" },
          ].map((item) => (
            <View key={item.label} style={styles.summaryItem}>
              <Text style={[styles.summaryValue, { color: item.color }]}>{item.value}</Text>
              <Text style={styles.summaryLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* ── Upcoming Sessions ────────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Upcoming Sessions</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sessionScroll}>
          {upcomingSessions.map((s) => (
            <View key={s.id} style={[styles.sessionChip, { borderLeftColor: s.color }]}>
              <Text style={styles.sessionPlan}>{s.plan}</Text>
              <Text style={styles.sessionTherapist}>{s.therapist}</Text>
              <Text style={[styles.sessionTime, { color: s.color }]}>{s.time}</Text>
            </View>
          ))}
        </ScrollView>

        {/* ── Care Plans ───────────────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>All Care Plans</Text>
        {isTablet ? (
          <View>{renderTabletGrid()}</View>
        ) : (
          carePlans.map((plan) => (
            <PhoneCard key={plan.id} plan={plan} onPress={openDetail} />
          ))
        )}
      </ScrollView>

      {/* ── Bottom Sheet Detail ──────────────────────────────────────────────── */}
      <RawBottomSheet
        ref={bottomSheetRef}
        height={isTablet ? height * 0.82 : height * 0.78}
        openDuration={280}
        closeDuration={220}
        customStyles={{
          wrapper: { backgroundColor: "rgba(0,0,0,0.45)" },
          draggableIcon: { backgroundColor: "#D0D0D0", width: 44, height: 4 },
          container: {
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            backgroundColor: "#FFFFFF",
            paddingBottom: 30,
          },
        }}
        closeOnDragDown
        closeOnPressMask
      >
        {selectedPlan && (
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Sheet Header */}
            <View
              style={[
                styles.sheetHeader,
                { backgroundColor: selectedPlan.accent },
              ]}
            >
              <View style={styles.sheetHeaderRow}>
                <View style={[styles.sheetIcon, { backgroundColor: selectedPlan.color + "22" }]}>
                  <Text style={styles.sheetIconText}>{selectedPlan.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.sheetCategory}>{selectedPlan.category}</Text>
                  <Text style={styles.sheetTitle}>{selectedPlan.title}</Text>
                  <Text style={styles.sheetTherapist}>👩‍⚕️ {selectedPlan.therapist}</Text>
                </View>
                <View>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor:
                          selectedPlan.status === "Active" ? "#E9F8F1" : "#FFF3E0",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        {
                          color: selectedPlan.status === "Active" ? "#27AE60" : "#E67E22",
                        },
                      ]}
                    >
                      {selectedPlan.status}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Progress */}
              <View style={styles.sheetProgressRow}>
                <Text style={styles.sheetProgressLabel}>Overall Progress</Text>
                <Text style={[styles.sheetProgressValue, { color: selectedPlan.color }]}>
                  {selectedPlan.progress}%
                </Text>
              </View>
              <View style={styles.sheetProgressTrack}>
                <View
                  style={[
                    styles.sheetProgressFill,
                    {
                      width: `${selectedPlan.progress}%`,
                      backgroundColor: selectedPlan.color,
                    },
                  ]}
                />
              </View>

              {/* Stats Row */}
              <View style={styles.sheetStatsRow}>
                <View style={styles.sheetStat}>
                  <Text style={styles.sheetStatValue}>{selectedPlan.sessions}</Text>
                  <Text style={styles.sheetStatLabel}>Sessions</Text>
                </View>
                <View style={styles.sheetStatDivider} />
                <View style={styles.sheetStat}>
                  <Text style={styles.sheetStatValue}>
                    {selectedPlan.completedGoals}/{selectedPlan.totalGoals}
                  </Text>
                  <Text style={styles.sheetStatLabel}>Goals Done</Text>
                </View>
                <View style={styles.sheetStatDivider} />
                <View style={styles.sheetStat}>
                  <Text style={styles.sheetStatValue} numberOfLines={1}>
                    {selectedPlan.nextSession.split(",")[0]}
                  </Text>
                  <Text style={styles.sheetStatLabel}>Next Session</Text>
                </View>
              </View>
            </View>

            {/* Tab Switcher */}
            <View style={styles.tabRow}>
              {["goals", "notes", "sessions"].map((tab) => (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={[
                    styles.tabBtn,
                    activeTab === tab && {
                      borderBottomColor: selectedPlan.color,
                      borderBottomWidth: 2.5,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.tabLabel,
                      activeTab === tab && { color: selectedPlan.color, fontWeight: "700" },
                    ]}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.sheetBody}>
              {/* Goals Tab */}
              {activeTab === "goals" && (
                <View>
                  {selectedPlan.goals.map((goal) => (
                    <View key={goal.id} style={styles.goalItem}>
                      <View
                        style={[
                          styles.goalCheck,
                          {
                            backgroundColor: goal.done ? selectedPlan.color : "transparent",
                            borderColor: goal.done ? selectedPlan.color : "#D0D0D0",
                          },
                        ]}
                      >
                        {goal.done && <Text style={styles.goalCheckMark}>✓</Text>}
                      </View>
                      <Text
                        style={[
                          styles.goalText,
                          goal.done && {
                            textDecorationLine: "line-through",
                            color: "#AAAAAA",
                          },
                        ]}
                      >
                        {goal.text}
                      </Text>
                    </View>
                  ))}

                  <TouchableOpacity
                    style={[styles.addGoalBtn, { borderColor: selectedPlan.color }]}
                  >
                    <Text style={[styles.addGoalText, { color: selectedPlan.color }]}>
                      + Add New Goal
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* Notes Tab */}
              {activeTab === "notes" && (
                <View>
                  <View style={[styles.noteCard, { borderLeftColor: selectedPlan.color }]}>
                    <Text style={styles.noteLabel}>Therapist Notes</Text>
                    <Text style={styles.noteText}>{selectedPlan.notes}</Text>
                  </View>
                  <TouchableOpacity style={[styles.addGoalBtn, { borderColor: selectedPlan.color }]}>
                    <Text style={[styles.addGoalText, { color: selectedPlan.color }]}>
                      + Add Parent Note
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* Sessions Tab */}
              {activeTab === "sessions" && (
                <View>
                  {[...Array(4)].map((_, i) => (
                    <View key={i} style={styles.sessionRow}>
                      <View style={[styles.sessionDot, { backgroundColor: selectedPlan.color }]} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.sessionRowTitle}>Session #{selectedPlan.sessions - i}</Text>
                        <Text style={styles.sessionRowDate}>
                          {["Mon Feb 17", "Mon Feb 10", "Mon Feb 03", "Mon Jan 27"][i]} · 45 min
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.sessionStatusPill,
                          { backgroundColor: "#E9F8F1" },
                        ]}
                      >
                        <Text style={{ color: "#27AE60", fontSize: 11, fontWeight: "600" }}>
                          Completed
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>

            {/* CTA */}
            <TouchableOpacity
              style={[styles.ctaBtn, { backgroundColor: selectedPlan.color }]}
            >
              <Text style={styles.ctaBtnText}>
                {selectedPlan.status === "Active" ? "📅  Schedule Next Session" : "▶  Resume Plan"}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </RawBottomSheet>
    </SafeAreaView>
  );
}

CarePlanScreen.navigationOptions = navigationOptions;


export default CarePlanScreen;

// ─── PHONE CARD ───────────────────────────────────────────────────────────────
const PhoneCard = ({ plan, onPress }) => (
  <TouchableOpacity
    style={[styles.phoneCard, { borderLeftColor: plan.color }]}
    onPress={() => onPress(plan)}
    activeOpacity={0.88}
  >
    <View style={styles.phoneCardTop}>
      <View style={[styles.phoneIconWrap, { backgroundColor: plan.accent }]}>
        <Text style={styles.phoneIcon}>{plan.icon}</Text>
      </View>
      <View style={{ flex: 1, marginLeft: 14 }}>
        <Text style={styles.phoneCardCategory}>{plan.category}</Text>
        <Text style={styles.phoneCardTitle}>{plan.title}</Text>
        <Text style={styles.phoneCardTherapist}>{plan.therapist}</Text>
      </View>
      <ProgressRing progress={plan.progress} color={plan.color} size={52} strokeWidth={5} />
    </View>

    <View style={styles.phoneCardProgressRow}>
      <View style={styles.phoneCardTrack}>
        <View
          style={[styles.phoneCardFill, { width: `${plan.progress}%`, backgroundColor: plan.color }]}
        />
      </View>
    </View>

    <View style={styles.phoneCardBottom}>
      <Text style={styles.phoneCardNext}>🕐 {plan.nextSession}</Text>
      <View
        style={[
          styles.statusBadge,
          { backgroundColor: plan.status === "Active" ? "#E9F8F1" : "#FFF3E0" },
        ]}
      >
        <Text
          style={[
            styles.statusText,
            { color: plan.status === "Active" ? "#27AE60" : "#E67E22" },
          ]}
        >
          {plan.status}
        </Text>
      </View>
    </View>
  </TouchableOpacity>
);

// ─── TABLET CARD ──────────────────────────────────────────────────────────────
const TabletCard = ({ plan, onPress }) => (
  <TouchableOpacity
    style={[styles.tabletCard, { borderTopColor: plan.color }]}
    onPress={() => onPress(plan)}
    activeOpacity={0.88}
  >
    {/* Top */}
    <View style={styles.tabletCardHeader}>
      <View style={[styles.tabletIconBg, { backgroundColor: plan.accent }]}>
        <Text style={styles.tabletIcon}>{plan.icon}</Text>
      </View>
      <View style={{ flex: 1, marginLeft: 16 }}>
        <Text style={styles.tabletCategory}>{plan.category}</Text>
        <Text style={styles.tabletTitle}>{plan.title}</Text>
      </View>
      <View
        style={[
          styles.statusBadge,
          { backgroundColor: plan.status === "Active" ? "#E9F8F1" : "#FFF3E0" },
        ]}
      >
        <Text
          style={[
            styles.statusText,
            { color: plan.status === "Active" ? "#27AE60" : "#E67E22" },
          ]}
        >
          {plan.status}
        </Text>
      </View>
    </View>

    {/* Progress */}
    <View style={styles.tabletProgressSection}>
      <ProgressRing progress={plan.progress} color={plan.color} size={80} strokeWidth={7} />
      <View style={{ flex: 1, marginLeft: 20 }}>
        <Text style={styles.tabletProgressTitle}>Progress</Text>
        <View style={styles.tabletTrack}>
          <View
            style={[
              styles.tabletFill,
              { width: `${plan.progress}%`, backgroundColor: plan.color },
            ]}
          />
        </View>
        <View style={styles.tabletGoalRow}>
          <Text style={styles.tabletGoalText}>
            ✅ {plan.completedGoals} of {plan.totalGoals} goals complete
          </Text>
        </View>
      </View>
    </View>

    {/* Divider */}
    <View style={styles.tabletDivider} />

    {/* Therapist & Session */}
    <View style={styles.tabletMeta}>
      <View style={styles.tabletMetaItem}>
        <Text style={styles.tabletMetaLabel}>Therapist</Text>
        <Text style={styles.tabletMetaValue}>{plan.therapist}</Text>
      </View>
      <View style={styles.tabletMetaItem}>
        <Text style={styles.tabletMetaLabel}>Next Session</Text>
        <Text style={[styles.tabletMetaValue, { color: plan.color }]}>{plan.nextSession}</Text>
      </View>
      <View style={styles.tabletMetaItem}>
        <Text style={styles.tabletMetaLabel}>Total Sessions</Text>
        <Text style={styles.tabletMetaValue}>{plan.sessions}</Text>
      </View>
    </View>

    {/* Goals preview */}
    <View style={styles.tabletGoalsPreview}>
      {plan.goals.map((g) => (
        <View key={g.id} style={styles.tabletGoalChip}>
          <View
            style={[
              styles.tabletGoalDot,
              { backgroundColor: g.done ? plan.color : "#D0D0D0" },
            ]}
          />
          <Text
            style={[
              styles.tabletGoalChipText,
              g.done && { color: "#AAAAAA", textDecorationLine: "line-through" },
            ]}
            numberOfLines={1}
          >
            {g.text}
          </Text>
        </View>
      ))}
    </View>

    {/* Footer CTA */}
    <TouchableOpacity
      style={[styles.tabletCardCTA, { backgroundColor: plan.color + "18", borderColor: plan.color }]}
      onPress={() => onPress(plan)}
    >
      <Text style={[styles.tabletCTAText, { color: plan.color }]}>View Full Plan →</Text>
    </TouchableOpacity>
  </TouchableOpacity>
);

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8F9FB" },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 40 },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: isTablet ? 36 : 20,
    paddingVertical: isTablet ? 22 : 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  headerSub: {
    fontSize: isTablet ? 13 : 11,
    color: "#5E9FFF",
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  headerTitle: {
    fontSize: isTablet ? 30 : 22,
    fontWeight: "800",
    color: "#1A1A2E",
    marginTop: 2,
  },
  avatarWrap: {
    width: isTablet ? 52 : 42,
    height: isTablet ? 52 : 42,
    borderRadius: isTablet ? 26 : 21,
    backgroundColor: "#5E9FFF",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#FFF", fontWeight: "800", fontSize: isTablet ? 20 : 16 },
  avatarBadge: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#6ECFA8",
    borderWidth: 2,
    borderColor: "#FFF",
  },

  // Summary
  summaryBar: {
    flexDirection: "row",
    marginHorizontal: isTablet ? 36 : 20,
    marginTop: isTablet ? 24 : 18,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: isTablet ? 20 : 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryItem: { flex: 1, alignItems: "center" },
  summaryValue: { fontSize: isTablet ? 26 : 20, fontWeight: "800" },
  summaryLabel: { fontSize: isTablet ? 12 : 10, color: "#999", marginTop: 3, fontWeight: "500" },

  // Section title
  sectionTitle: {
    fontSize: isTablet ? 19 : 15,
    fontWeight: "700",
    color: "#1A1A2E",
    marginHorizontal: isTablet ? 36 : 20,
    marginTop: isTablet ? 28 : 22,
    marginBottom: isTablet ? 14 : 10,
  },

  // Session chips
  sessionScroll: { paddingLeft: isTablet ? 36 : 20 },
  sessionChip: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: isTablet ? 18 : 14,
    marginRight: 12,
    borderLeftWidth: 4,
    minWidth: isTablet ? 220 : 170,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  sessionPlan: { fontSize: isTablet ? 15 : 13, fontWeight: "700", color: "#1A1A2E" },
  sessionTherapist: { fontSize: isTablet ? 12 : 11, color: "#888", marginTop: 2 },
  sessionTime: { fontSize: isTablet ? 13 : 11, fontWeight: "600", marginTop: 6 },

  // Status badge
  statusBadge: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },
  statusText: { fontSize: isTablet ? 12 : 10, fontWeight: "700" },

  // Phone card
  phoneCard: {
    backgroundColor: "#FFF",
    marginHorizontal: isTablet ? 36 : 20,
    marginBottom: 14,
    borderRadius: 18,
    padding: 18,
    borderLeftWidth: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  phoneCardTop: { flexDirection: "row", alignItems: "center" },
  phoneIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  phoneIcon: { fontSize: 22 },
  phoneCardCategory: { fontSize: 10, color: "#999", fontWeight: "600", textTransform: "uppercase" },
  phoneCardTitle: { fontSize: 15, fontWeight: "700", color: "#1A1A2E", marginTop: 1 },
  phoneCardTherapist: { fontSize: 11, color: "#888", marginTop: 2 },
  phoneCardProgressRow: { marginTop: 14 },
  phoneCardTrack: {
    height: 6,
    backgroundColor: "#F0F0F0",
    borderRadius: 3,
    overflow: "hidden",
  },
  phoneCardFill: { height: 6, borderRadius: 3 },
  phoneCardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  phoneCardNext: { fontSize: 11, color: "#888" },

  // Tablet grid
  tabletRow: {
    flexDirection: "row",
    marginHorizontal: 36,
    marginBottom: 20,
    gap: 20,
  },
  tabletCard: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 24,
    borderTopWidth: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 12,
    elevation: 5,
  },
  tabletCardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  tabletIconBg: {
    width: 62,
    height: 62,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  tabletIcon: { fontSize: 30 },
  tabletCategory: {
    fontSize: 11,
    color: "#999",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  tabletTitle: { fontSize: 20, fontWeight: "800", color: "#1A1A2E", marginTop: 3 },

  tabletProgressSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  tabletProgressTitle: { fontSize: 12, color: "#999", fontWeight: "600", marginBottom: 8 },
  tabletTrack: {
    height: 8,
    backgroundColor: "#F0F0F0",
    borderRadius: 4,
    overflow: "hidden",
  },
  tabletFill: { height: 8, borderRadius: 4 },
  tabletGoalRow: { marginTop: 8 },
  tabletGoalText: { fontSize: 12, color: "#888" },

  tabletDivider: { height: 1, backgroundColor: "#F5F5F5", marginBottom: 16 },
  tabletMeta: { flexDirection: "row", marginBottom: 18, gap: 12 },
  tabletMetaItem: { flex: 1 },
  tabletMetaLabel: { fontSize: 11, color: "#AAA", fontWeight: "600" },
  tabletMetaValue: { fontSize: 13, fontWeight: "700", color: "#333", marginTop: 3 },

  tabletGoalsPreview: { gap: 8, marginBottom: 18 },
  tabletGoalChip: { flexDirection: "row", alignItems: "center", gap: 8 },
  tabletGoalDot: { width: 8, height: 8, borderRadius: 4 },
  tabletGoalChipText: { fontSize: 13, color: "#444", flex: 1 },

  tabletCardCTA: {
    borderRadius: 14,
    borderWidth: 1.5,
    paddingVertical: 12,
    alignItems: "center",
  },
  tabletCTAText: { fontWeight: "700", fontSize: 14 },

  // Bottom sheet
  sheetHeader: {
    padding: isTablet ? 28 : 22,
    paddingTop: isTablet ? 20 : 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  sheetHeaderRow: { flexDirection: "row", alignItems: "flex-start", gap: 14, marginBottom: 18 },
  sheetIcon: {
    width: isTablet ? 72 : 56,
    height: isTablet ? 72 : 56,
    borderRadius: isTablet ? 20 : 16,
    alignItems: "center",
    justifyContent: "center",
  },
  sheetIconText: { fontSize: isTablet ? 34 : 26 },
  sheetCategory: {
    fontSize: isTablet ? 12 : 10,
    color: "#999",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  sheetTitle: {
    fontSize: isTablet ? 26 : 20,
    fontWeight: "800",
    color: "#1A1A2E",
    marginTop: 2,
  },
  sheetTherapist: { fontSize: isTablet ? 14 : 12, color: "#666", marginTop: 4 },
  sheetProgressRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  sheetProgressLabel: { fontSize: isTablet ? 14 : 12, color: "#888", fontWeight: "600" },
  sheetProgressValue: { fontSize: isTablet ? 16 : 14, fontWeight: "800" },
  sheetProgressTrack: {
    height: isTablet ? 10 : 8,
    backgroundColor: "#E8E8E8",
    borderRadius: 5,
    overflow: "hidden",
    marginBottom: 18,
  },
  sheetProgressFill: { height: "100%", borderRadius: 5 },
  sheetStatsRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 14,
    paddingVertical: isTablet ? 16 : 12,
  },
  sheetStat: { flex: 1, alignItems: "center" },
  sheetStatValue: { fontSize: isTablet ? 20 : 16, fontWeight: "800", color: "#1A1A2E" },
  sheetStatLabel: { fontSize: isTablet ? 12 : 10, color: "#999", marginTop: 2 },
  sheetStatDivider: { width: 1, height: 36, backgroundColor: "#EEEEEE" },

  // Tabs
  tabRow: {
    flexDirection: "row",
    paddingHorizontal: isTablet ? 28 : 22,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    backgroundColor: "#FFF",
  },
  tabBtn: {
    flex: 1,
    paddingVertical: isTablet ? 16 : 13,
    alignItems: "center",
    borderBottomWidth: 2.5,
    borderBottomColor: "transparent",
  },
  tabLabel: { fontSize: isTablet ? 15 : 13, fontWeight: "600", color: "#AAAAAA" },

  // Sheet body
  sheetBody: { padding: isTablet ? 28 : 22 },

  goalItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: isTablet ? 14 : 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F8F8",
  },
  goalCheck: {
    width: isTablet ? 28 : 24,
    height: isTablet ? 28 : 24,
    borderRadius: isTablet ? 8 : 7,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  goalCheckMark: { color: "#FFF", fontSize: isTablet ? 14 : 12, fontWeight: "700" },
  goalText: { fontSize: isTablet ? 16 : 14, color: "#333", flex: 1 },

  addGoalBtn: {
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 16,
  },
  addGoalText: { fontWeight: "700", fontSize: isTablet ? 15 : 13 },

  noteCard: {
    backgroundColor: "#FAFAFA",
    borderRadius: 14,
    padding: isTablet ? 20 : 16,
    borderLeftWidth: 4,
    marginBottom: 16,
  },
  noteLabel: { fontSize: 11, color: "#AAA", fontWeight: "700", marginBottom: 8, textTransform: "uppercase" },
  noteText: { fontSize: isTablet ? 15 : 14, color: "#444", lineHeight: isTablet ? 24 : 22 },

  sessionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: isTablet ? 14 : 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F8F8",
    gap: 12,
  },
  sessionDot: { width: 10, height: 10, borderRadius: 5 },
  sessionRowTitle: { fontSize: isTablet ? 15 : 13, fontWeight: "700", color: "#333" },
  sessionRowDate: { fontSize: isTablet ? 13 : 11, color: "#999", marginTop: 2 },
  sessionStatusPill: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },

  // CTA
  ctaBtn: {
    marginHorizontal: isTablet ? 28 : 22,
    marginTop: 8,
    borderRadius: 18,
    paddingVertical: isTablet ? 18 : 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  ctaBtnText: { color: "#FFF", fontWeight: "800", fontSize: isTablet ? 17 : 15 },
});