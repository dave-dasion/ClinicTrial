import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
  Platform,
} from "react-native";
import RBSheet from "react-native-raw-bottom-sheet";

import navigationOptions from "./SpeechSummary.navigationOptions";

const { width, height } = Dimensions.get("window");
const isTablet = width >= 768;

// ─── Data ────────────────────────────────────────────────────────────────────

const therapyActivities = [
  {
    id: 1, 
    category: "Speech Therapy",
    title: "Respond to Name Practice",
    duration: "10 min",
    emoji: "🗣️",
    color: "#6C63FF",
    lightColor: "#EEF0FF",
    description:
      "Practice responding to your name being called from different distances and volumes. This exercise helps improve auditory attention and response initiation.",
    steps: [
      "Find a quiet room with minimal distractions.",
      "Begin by calling the child's name softly from 1 meter away.",
      "Wait up to 5 seconds for a response (eye contact, head turn, or verbal).",
      "Gradually increase the distance or background noise across sessions.",
      "Celebrate each response with enthusiastic praise.",
    ],
    tips: "Use the child's preferred name and a warm, inviting tone. Avoid repeating the name multiple times before a response.",
    difficulty: "Beginner",
    frequency: "Daily",
    materials: "None required",
  },
  {
    id: 2,
    category: "Social Skills",
    title: "Eye Contact Exercise",
    duration: "8 min",
    emoji: "👁️",
    color: "#FF6584",
    lightColor: "#FFF0F3",
    description:
      "Build comfort and duration of eye contact through structured, playful interactions. Eye contact is a foundational social skill that supports communication.",
    steps: [
      "Sit at the child's eye level in a comfortable, familiar space.",
      "Hold a favourite toy or object near your face to naturally draw gaze.",
      "When eye contact occurs, immediately reinforce with praise or a small reward.",
      "Gradually fade the object prompt, reinforcing spontaneous eye contact.",
      "Work up to 3–5 seconds of sustained eye contact.",
    ],
    tips: "Never force eye contact. Instead, make it rewarding and fun. Use 'Look at me' cues only when the child is calm.",
    difficulty: "Intermediate",
    frequency: "Twice daily",
    materials: "Favourite toy or sticker chart",
  },
  {
    id: 3,
    category: "Behavior Training",
    title: "Turn-Taking Game",
    duration: "12 min",
    emoji: "🎲",
    color: "#43C6AC",
    lightColor: "#EDFAF6",
    description:
      "Develop patience, perspective-taking, and cooperative play skills through structured turn-taking activities. This is a key stepping stone to peer interaction.",
    steps: [
      "Choose a simple game the child enjoys (e.g. rolling a ball, stacking blocks).",
      "Establish a clear visual 'my turn / your turn' signal (card, timer, or phrase).",
      "Take the first turn briefly to model the behavior.",
      "Prompt the child with 'Your turn!' and hand over the object.",
      "Repeat 5–8 exchanges, gradually reducing prompts.",
    ],
    tips: "Keep games short and high-interest. Celebrate waiting with 'Great waiting!' as soon as the child pauses for your turn.",
    difficulty: "Intermediate",
    frequency: "3× per week",
    materials: "Ball, blocks, or simple board game",
  },
  {
    id: 4,
    category: "Sensory Activity",
    title: "Calm Breathing Exercise",
    duration: "5 min",
    emoji: "🌬️",
    color: "#F7971E",
    lightColor: "#FFF8EE",
    description:
      "Teach self-regulation through guided breathing techniques. Controlled breathing activates the parasympathetic nervous system and reduces sensory overload responses.",
    steps: [
      "Sit comfortably with the child in a peaceful space.",
      "Model slow belly breathing: inhale for 4 counts, hold for 2, exhale for 4.",
      "Use a visual aid – a pinwheel, bubbles, or animated breathing guide.",
      "Practice 5 complete breath cycles together.",
      "Add a calming phrase: 'I am calm. I am safe.'",
    ],
    tips: "Practice during calm moments so the skill is available during dysregulation. A glitter jar can serve as a beautiful visual cue.",
    difficulty: "Beginner",
    frequency: "Daily (morning & evening)",
    materials: "Pinwheel, bubbles, or glitter jar",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

const TherapyScreen = () => {
  const [completed, setCompleted] = useState<number[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<
    (typeof therapyActivities)[0] | null
  >(null);
  const rbSheetRef = useRef<any>(null);

  const toggleComplete = (id: number) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const openDetail = (activity: (typeof therapyActivities)[0]) => {
    setSelectedActivity(activity);
    rbSheetRef.current?.open();
  };

  const progressPercent = (completed.length / therapyActivities.length) * 100;

  return (
    <View style={styles.root}>
      {/* ── Header ── */}
      <View style={styles.headerBar}>
        <View>
          <Text style={styles.headerSub}>Good morning 🌤️</Text>
          <Text style={styles.headerTitle}>Today's Therapy Plan</Text>
        </View>
        <View style={styles.progressBadge}>
          <Text style={styles.progressBadgeNum}>{completed.length}</Text>
          <Text style={styles.progressBadgeDen}>
            /{therapyActivities.length}
          </Text>
        </View>
      </View>

      {/* ── Progress Bar ── */}
      <View style={styles.progressBarOuter}>
        <View style={[styles.progressBarFill, { width: `${progressPercent}%` as any }]} />
      </View>
      <Text style={styles.progressLabel}>
        {completed.length === therapyActivities.length
          ? "🎉 All activities complete!"
          : `${therapyActivities.length - completed.length} activities remaining`}
      </Text>

      {/* ── Activity Cards ── */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isTablet ? (
          /* Tablet: 2-column grid */
          <View style={styles.tabletGrid}>
            {therapyActivities.map((item) => (
              <ActivityCard
                key={item.id}
                item={item}
                isCompleted={completed.includes(item.id)}
                onToggle={toggleComplete}
                onDetail={openDetail}
                tablet
              />
            ))}
          </View>
        ) : (
          /* Phone: single column */
          therapyActivities.map((item) => (
            <ActivityCard
              key={item.id}
              item={item}
              isCompleted={completed.includes(item.id)}
              onToggle={toggleComplete}
              onDetail={openDetail}
            />
          ))
        )}
      </ScrollView>

      {/* ── Bottom Sheet ── */}
      <RBSheet
        ref={rbSheetRef}
        height={isTablet ? height * 0.82 : height * 0.88}
        openDuration={280}
        closeDuration={220}
        customStyles={{
          wrapper: { backgroundColor: "rgba(10,10,30,0.45)" },
          container: {
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            backgroundColor: "#FAFBFF",
            paddingBottom: 30,
          },
          draggableIcon: {
            backgroundColor: "#D0D5E8",
            width: 48,
            height: 5,
            borderRadius: 3,
          },
        }}
        draggable
      >
        {selectedActivity && (
          <DetailSheet
            activity={selectedActivity}
            isCompleted={completed.includes(selectedActivity.id)}
            onToggle={() => {
              toggleComplete(selectedActivity.id);
              rbSheetRef.current?.close();
            }}
            onClose={() => rbSheetRef.current?.close()}
          />
        )}
      </RBSheet>
    </View>
  );
};

// ─── Activity Card ────────────────────────────────────────────────────────────

interface CardProps {
  item: (typeof therapyActivities)[0];
  isCompleted: boolean;
  onToggle: (id: number) => void;
  onDetail: (item: (typeof therapyActivities)[0]) => void;
  tablet?: boolean;
}

const ActivityCard: React.FC<CardProps> = ({
  item,
  isCompleted,
  onToggle,
  onDetail,
  tablet,
}) => {
  return (
    <View
      style={[
        styles.card,
        tablet && styles.cardTablet,
        isCompleted && styles.cardCompleted,
      ]}
    >
      {/* Color accent bar */}
      <View style={[styles.cardAccent, { backgroundColor: item.color }]} />

      {/* Emoji badge */}
      <View style={[styles.emojiBadge, { backgroundColor: item.lightColor }]}>
        <Text style={styles.emojiText}>{item.emoji}</Text>
      </View>

      <Text style={[styles.category, { color: item.color }]}>
        {item.category}
      </Text>
      <Text style={[styles.title, tablet && styles.titleTablet]}>
        {item.title}
      </Text>

      <View style={styles.metaRow}>
        <Text style={styles.metaChip}>⏱ {item.duration}</Text>
        <Text style={[styles.metaChip, { color: item.color, borderColor: item.lightColor, backgroundColor: item.lightColor }]}>
          {item.difficulty}
        </Text>
      </View>

      {tablet && (
        <Text style={styles.descriptionPreview} numberOfLines={2}>
          {item.description}
        </Text>
      )}

      <View style={styles.cardActions}>
        <TouchableOpacity
          style={styles.detailBtn}
          onPress={() => onDetail(item)}
          activeOpacity={0.7}
        >
          <Text style={styles.detailBtnText}>View Details</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.startBtn,
            { backgroundColor: item.color },
            isCompleted && styles.completedBtn,
          ]}
          onPress={() => onToggle(item.id)}
          activeOpacity={0.8}
        >
          <Text style={styles.startBtnText}>
            {isCompleted ? "✅ Done" : "Start"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─── Detail Sheet ─────────────────────────────────────────────────────────────

interface DetailProps {
  activity: (typeof therapyActivities)[0];
  isCompleted: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const DetailSheet: React.FC<DetailProps> = ({
  activity,
  isCompleted,
  onToggle,
  onClose,
}) => {
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.sheetContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.sheetHeader}>
        <View
          style={[styles.sheetEmojiBadge, { backgroundColor: activity.lightColor }]}
        >
          <Text style={styles.sheetEmoji}>{activity.emoji}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.sheetCategory, { color: activity.color }]}>
            {activity.category}
          </Text>
          <Text style={styles.sheetTitle}>{activity.title}</Text>
        </View>
      </View>

      {/* Meta chips */}
      <View style={styles.sheetMetaRow}>
        {[
          { label: "⏱ Duration", value: activity.duration },
          { label: "📈 Level", value: activity.difficulty },
          { label: "🔁 Frequency", value: activity.frequency },
        ].map((m) => (
          <View
            key={m.label}
            style={[styles.sheetMetaChip, { borderColor: activity.lightColor, backgroundColor: activity.lightColor }]}
          >
            <Text style={styles.sheetMetaLabel}>{m.label}</Text>
            <Text style={[styles.sheetMetaValue, { color: activity.color }]}>
              {m.value}
            </Text>
          </View>
        ))}
      </View>

      {/* Description */}
      <View style={styles.sheetSection}>
        <Text style={styles.sectionTitle}>About this Activity</Text>
        <Text style={styles.sectionBody}>{activity.description}</Text>
      </View>

      {/* Steps */}
      <View style={styles.sheetSection}>
        <Text style={styles.sectionTitle}>Step-by-Step Guide</Text>
        {activity.steps.map((step, i) => (
          <View key={i} style={styles.stepRow}>
            <View
              style={[styles.stepNum, { backgroundColor: activity.color }]}
            >
              <Text style={styles.stepNumText}>{i + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </View>

      {/* Materials */}
      <View style={[styles.sheetSection, styles.materialsBox]}>
        <Text style={styles.sectionTitle}>🧰 Materials Needed</Text>
        <Text style={styles.sectionBody}>{activity.materials}</Text>
      </View>

      {/* Tips */}
      <View style={[styles.sheetSection, styles.tipsBox, { borderLeftColor: activity.color }]}>
        <Text style={[styles.sectionTitle, { color: activity.color }]}>
          💡 Therapist Tip
        </Text>
        <Text style={styles.sectionBody}>{activity.tips}</Text>
      </View>

      {/* Actions */}
      <View style={styles.sheetActions}>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeBtnText}>Close</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.markBtn,
            { backgroundColor: isCompleted ? "#2ECC71" : activity.color },
          ]}
          onPress={onToggle}
        >
          <Text style={styles.markBtnText}>
            {isCompleted ? "✅ Mark Incomplete" : "✔ Mark Complete"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

TherapyScreen.navigationOptions = navigationOptions;

export default TherapyScreen;

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#F4F6FF",
  },

  // Header
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: isTablet ? 40 : 22,
    paddingTop: isTablet ? 48 : 56,
    paddingBottom: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  headerSub: {
    fontSize: isTablet ? 18 : 14,
    color: "#8A90B0",
    fontWeight: "500",
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: isTablet ? 32 : 22,
    fontWeight: "800",
    color: "#1A1D3A",
    letterSpacing: -0.5,
  },
  progressBadge: {
    flexDirection: "row",
    alignItems: "baseline",
    backgroundColor: "#EEF0FF",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },
  progressBadgeNum: {
    fontSize: isTablet ? 32 : 24,
    fontWeight: "800",
    color: "#6C63FF",
  },
  progressBadgeDen: {
    fontSize: isTablet ? 18 : 14,
    fontWeight: "600",
    color: "#9BA3CC",
    marginLeft: 2,
  },

  // Progress bar
  progressBarOuter: {
    height: 6,
    backgroundColor: "#E0E4F7",
    marginHorizontal: isTablet ? 40 : 22,
    marginTop: 16,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#6C63FF",
    borderRadius: 3,
  },
  progressLabel: {
    fontSize: isTablet ? 15 : 13,
    color: "#8A90B0",
    marginHorizontal: isTablet ? 40 : 22,
    marginTop: 6,
    marginBottom: 12,
    fontWeight: "500",
  },

  // Scroll
  scrollContent: {
    paddingHorizontal: isTablet ? 40 : 18,
    paddingBottom: 40,
  },
  tabletGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 20,
  },

  // Card
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginBottom: 16,
    padding: 20,
    overflow: "hidden",
    shadowColor: "#6C63FF",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  cardTablet: {
    width: (width - 100) / 2,
    marginBottom: 0,
    padding: 28,
  },
  cardCompleted: {
    opacity: 0.75,
  },
  cardAccent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  emojiBadge: {
    width: isTablet ? 64 : 48,
    height: isTablet ? 64 : 48,
    borderRadius: isTablet ? 18 : 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    marginTop: 8,
  },
  emojiText: {
    fontSize: isTablet ? 30 : 22,
  },
  category: {
    fontSize: isTablet ? 14 : 12,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  title: {
    fontSize: isTablet ? 22 : 17,
    fontWeight: "800",
    color: "#1A1D3A",
    marginBottom: 10,
    lineHeight: isTablet ? 30 : 23,
  },
  titleTablet: {
    fontSize: 22,
  },
  metaRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: isTablet ? 14 : 10,
  },
  metaChip: {
    fontSize: isTablet ? 13 : 12,
    color: "#6B7280",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontWeight: "600",
    overflow: "hidden",
  },
  descriptionPreview: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 14,
  },
  cardActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 6,
  },
  detailBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: "#D0D5E8",
    borderRadius: 12,
    paddingVertical: isTablet ? 14 : 11,
    alignItems: "center",
  },
  detailBtnText: {
    fontSize: isTablet ? 15 : 13,
    fontWeight: "700",
    color: "#5A6080",
  },
  startBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: isTablet ? 14 : 11,
    alignItems: "center",
  },
  completedBtn: {
    backgroundColor: "#2ECC71",
  },
  startBtnText: {
    fontSize: isTablet ? 15 : 13,
    fontWeight: "800",
    color: "#fff",
  },

  // Bottom Sheet Detail
  sheetContent: {
    paddingHorizontal: isTablet ? 40 : 24,
    paddingTop: 8,
    paddingBottom: 16,
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 20,
  },
  sheetEmojiBadge: {
    width: isTablet ? 80 : 64,
    height: isTablet ? 80 : 64,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  sheetEmoji: {
    fontSize: isTablet ? 40 : 32,
  },
  sheetCategory: {
    fontSize: isTablet ? 14 : 12,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  sheetTitle: {
    fontSize: isTablet ? 28 : 20,
    fontWeight: "800",
    color: "#1A1D3A",
    lineHeight: isTablet ? 36 : 26,
  },

  sheetMetaRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
    flexWrap: "wrap",
  },
  sheetMetaChip: {
    flex: 1,
    minWidth: 100,
    borderWidth: 1,
    borderRadius: 14,
    padding: isTablet ? 14 : 10,
    alignItems: "center",
  },
  sheetMetaLabel: {
    fontSize: isTablet ? 12 : 11,
    color: "#9BA3CC",
    fontWeight: "600",
    marginBottom: 3,
  },
  sheetMetaValue: {
    fontSize: isTablet ? 16 : 14,
    fontWeight: "800",
  },

  sheetSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: isTablet ? 18 : 15,
    fontWeight: "800",
    color: "#1A1D3A",
    marginBottom: 8,
  },
  sectionBody: {
    fontSize: isTablet ? 16 : 14,
    color: "#4B5270",
    lineHeight: isTablet ? 26 : 22,
  },

  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 12,
  },
  stepNum: {
    width: isTablet ? 30 : 24,
    height: isTablet ? 30 : 24,
    borderRadius: isTablet ? 15 : 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  stepNumText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: isTablet ? 14 : 12,
  },
  stepText: {
    flex: 1,
    fontSize: isTablet ? 15 : 14,
    color: "#4B5270",
    lineHeight: isTablet ? 24 : 21,
  },

  materialsBox: {
    backgroundColor: "#F8F9FF",
    padding: 16,
    borderRadius: 16,
  },
  tipsBox: {
    backgroundColor: "#FFFDF4",
    padding: 16,
    borderRadius: 16,
    borderLeftWidth: 4,
  },

  sheetActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 12,
  },
  closeBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: "#D0D5E8",
    borderRadius: 14,
    paddingVertical: isTablet ? 18 : 14,
    alignItems: "center",
  },
  closeBtnText: {
    fontSize: isTablet ? 16 : 15,
    fontWeight: "700",
    color: "#5A6080",
  },
  markBtn: {
    flex: 2,
    borderRadius: 14,
    paddingVertical: isTablet ? 18 : 14,
    alignItems: "center",
  },
  markBtnText: {
    fontSize: isTablet ? 16 : 15,
    fontWeight: "800",
    color: "#fff",
  },
});