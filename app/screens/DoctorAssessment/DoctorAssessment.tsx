import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Modal,
  Dimensions,
  Platform,
  PanResponder,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
  FlatList,
} from "react-native";

import { Colors } from "style";

import navigationOptions from "./DoctorAssessment.navigationOptions";

// ─── Types ───────────────────────────────────────────────────────────────────
type Answers = Record<string, string>;

interface Question {
  id: string;
  text: string;
  options: string[];
}

interface Section {
  key: string;
  title: string;
  icon: string;
  color: string;
  questions: Question[];
}

// ─── Data ────────────────────────────────────────────────────────────────────
const SECTIONS: Section[] = [
  {
    key: "communication",
    title: "Communication",
    icon: "💬",
    color: Colors.AppColor,
    questions: [
      { id: "c1", text: "Does your child respond when called by name?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "c2", text: "Does your child use words to communicate needs?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "c3", text: "Does your child combine two or more words?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "c4", text: "Does your child understand simple instructions?", options: ["Always", "Sometimes", "Rarely", "Never"] },
    ],
  },
  {
    key: "social",
    title: "Social",
    icon: "👥",
    color: "#7C5CFC",
    questions: [
      { id: "s1", text: "Does your child maintain eye contact?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "s2", text: "Does your child smile back when you smile?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "s3", text: "Does your child show interest in other children?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "s4", text: "Does your child engage in pretend play?", options: ["Always", "Sometimes", "Rarely", "Never"] },
    ],
  },
  {
    key: "behavior",
    title: "Behavior",
    icon: "🔄",
    color: "#F7874F",
    questions: [
      { id: "b1", text: "Does your child repeat words or phrases?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "b2", text: "Does your child insist on specific routines?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "b3", text: "Does your child have intense focused interests?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "b4", text: "Does your child have unusual body movements?", options: ["Always", "Sometimes", "Rarely", "Never"] },
    ],
  },
  {
    key: "sensory",
    title: "Sensory",
    icon: "✋",
    color: "#2BBFA4",
    questions: [
      { id: "se1", text: "Does your child over-react to sounds or textures?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "se2", text: "Does your child under-react to pain or temperature?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "se3", text: "Does your child seek unusual sensory stimulation?", options: ["Always", "Sometimes", "Rarely", "Never"] },
      { id: "se4", text: "Does your child have aversions to certain foods?", options: ["Always", "Sometimes", "Rarely", "Never"] },
    ],
  },
];

const STEPS = ["info", ...SECTIONS.map((s) => s.key), "review", "result"];
const CHIP_LABELS = ["Info", ...SECTIONS.map((s) => s.title), "Review", "Result"];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const getTablet = () => {
  const { width, height } = Dimensions.get("window");
  return Math.min(width, height) >= 600;
};

const getScore = (answers: Answers): number => {
  let score = 0;
  Object.values(answers).forEach((v) => {
    if (v === "Always") score += 3;
    else if (v === "Sometimes") score += 2;
    else if (v === "Rarely") score += 1;
  });
  return score;
};

const getResultLevel = (score: number, total: number) => {
  const pct = (score / total) * 100;
  if (pct < 25) return { label: "Low Concern", color: "#2BBFA4", desc: "Few indicators observed. Continue monitoring typical development milestones." };
  if (pct < 50) return { label: "Mild Concern", color: "#F7C94F", desc: "Some indicators present. A follow-up with a developmental pediatrician is recommended." };
  if (pct < 75) return { label: "Moderate Concern", color: "#F7874F", desc: "Multiple indicators observed. Please consult a specialist for a comprehensive evaluation." };
  return { label: "High Concern", color: "#E84A5F", desc: "Significant indicators observed. We strongly recommend seeking a professional autism assessment promptly." };
};

// ─── Bottom Sheet ─────────────────────────────────────────────────────────────
interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const BottomSheet: React.FC<BottomSheetProps> = ({ visible, onClose, title, children }) => {
  const translateY = useRef(new Animated.Value(700)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const { height, width } = useWindowDimensions();
  const tablet = getTablet();

  React.useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(translateY, { toValue: 0, useNativeDriver: true, damping: 22, stiffness: 220 }),
        Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, { toValue: 700, duration: 220, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }),
      ]).start();
    }
  }, [visible]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => g.dy > 8,
      onPanResponderMove: (_, g) => { if (g.dy > 0) translateY.setValue(g.dy); },
      onPanResponderRelease: (_, g) => {
        if (g.dy > 100) onClose();
        else Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
      },
    })
  ).current;

  if (!visible) return null;

  const sheetMaxHeight = height * (tablet ? 0.72 : 0.82);
  const sheetWidth = tablet ? Math.min(540, width * 0.62) : "100%";

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onClose}>
      <Animated.View style={[styles.overlay, { opacity }]}>
        <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1} />
        <Animated.View
          style={[
            styles.sheet,
            {
              transform: [{ translateY }],
              maxHeight: sheetMaxHeight,
              width: sheetWidth,
              alignSelf: tablet ? "center" : "stretch",
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
            },
          ]}
        >
          <View {...panResponder.panHandlers} style={styles.sheetDragArea}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>{title}</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 40 }}
            bounces={false}
          >
            {children}
          </ScrollView>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

// ─── Main Screen ──────────────────────────────────────────────────────────────
const AssessmentScreen = () => {
  const { width, height } = useWindowDimensions();
  const tablet = Math.min(width, height) >= 600;
  const contentMaxWidth = tablet ? Math.min(660, width * 0.74) : width;

  const [step, setStep] = useState(0);
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState("");
  const [childGender, setChildGender] = useState("");
  const [answers, setAnswers] = useState<Answers>({});
  const [sheetVisible, setSheetVisible] = useState(false);
  const [sheetContent, setSheetContent] = useState<{ title: string; body: React.ReactNode } | null>(null);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const chipListRef = useRef<FlatList>(null);

  const currentStepKey = STEPS[step];
  const currentSection = SECTIONS.find((s) => s.key === currentStepKey);
  const accentColor = currentSection?.color ?? Colors.AppColorSecondory;
  const totalAnswerable = SECTIONS.reduce((a, s) => a + s.questions.length, 0);
  const isResultStep = currentStepKey === "result";

  const animateSlide = (cb: () => void) => {
    slideAnim.setValue(40);
    Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, damping: 18, stiffness: 180 }).start();
    cb();
  };

  const goNext = () => {
    if (step < STEPS.length - 1) {
      const nextIdx = step + 1;
      animateSlide(() => {
        setStep(nextIdx);
        try { chipListRef.current?.scrollToIndex({ index: Math.min(nextIdx, CHIP_LABELS.length - 1), animated: true, viewPosition: 0.3 }); } catch (_) {}
      });
    }
  };

  const goBack = () => {
    if (step > 0) {
      const prevIdx = step - 1;
      animateSlide(() => {
        setStep(prevIdx);
        try { chipListRef.current?.scrollToIndex({ index: Math.max(prevIdx, 0), animated: true, viewPosition: 0.3 }); } catch (_) {}
      });
    }
  };

  const handleAnswer = (qId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const openSheet = (title: string, body: React.ReactNode) => {
    setSheetContent({ title, body });
    setSheetVisible(true);
  };

  const sectionAnswered = (sec: Section) => sec.questions.every((q) => answers[q.id]);

  const canProceed = () => {
    if (currentStepKey === "info") return childName.trim() !== "" && childAge.trim() !== "";
    if (currentSection) return sectionAnswered(currentSection);
    return true;
  };

  // ── Renderers ───────────────────────────────────────────── ──────────────────

  const renderInfo = () => (
    <View>
      <View style={styles.stepHeader}>
        <Text style={styles.stepIcon}>👶</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.stepTitle}>Child Information</Text>
          <Text style={styles.stepSubtitle}>Fill in the details below to begin.</Text>
        </View>
      </View>

      <Text style={styles.fieldLabel}>Child's Name *</Text>
      <TextInput
        placeholder="Enter full name"
        placeholderTextColor="#B0B8C9"
        style={[styles.input, { borderColor: accentColor + "66" }]}
        value={childName}
        onChangeText={setChildName}
      />

      <Text style={styles.fieldLabel}>Age (years) *</Text>
      <TextInput
        placeholder="e.g. 4"
        placeholderTextColor="#B0B8C9"
        keyboardType="numeric"
        style={[styles.input, { borderColor: accentColor + "66" }]}
        value={childAge}
        onChangeText={setChildAge}
      />

      <Text style={styles.fieldLabel}>Gender</Text>
      <View style={styles.genderRow}>
        {["Male", "Female", "Other"].map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.genderBtn, childGender === g && { backgroundColor: accentColor, borderColor: accentColor }]}
            onPress={() => setChildGender(g)}
          >
            <Text style={[styles.genderBtnText, childGender === g && { color: "#fff" }]}>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderSection = (section: Section) => (
    <View>
      <View style={styles.stepHeader}>
        <Text style={styles.stepIcon}>{section.icon}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.stepTitle}>{section.title}</Text>
          <Text style={styles.stepSubtitle}>Answer based on your child's typical behavior.</Text>
        </View>
      </View>

      {section.questions.map((q, idx) => (
        <View key={q.id} style={[styles.questionCard, { borderLeftColor: section.color }]}>
          <Text style={[styles.qNum, { color: section.color }]}>Q{idx + 1} of {section.questions.length}</Text>
          <Text style={styles.qText}>{q.text}</Text>
          <View style={styles.optionsGrid}>
            {q.options.map((opt) => {
              const sel = answers[q.id] === opt;
              return (
                <TouchableOpacity
                  key={opt}
                  style={[styles.optionChip, sel && { backgroundColor: section.color, borderColor: section.color }]}
                  onPress={() => handleAnswer(q.id, opt)}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.optionText, sel && { color: "#fff", fontWeight: "700" }]}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );

  const renderReview = () => (
    <View>
      <View style={styles.stepHeader}>
        <Text style={styles.stepIcon}>📋</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.stepTitle}>Review Answers</Text>
          <Text style={styles.stepSubtitle}>Tap any section to view details.</Text>
        </View>
      </View>

      <View style={styles.childCard}>
        <View style={styles.childAvatarCircle}>
          <Text style={{ fontSize: 28 }}>{childGender === "Female" ? "👧" : "👦"}</Text>
        </View>
        <View style={{ marginLeft: 14 }}>
          <Text style={styles.childCardName}>{childName}</Text>
          <Text style={styles.childCardMeta}>Age {childAge}{childGender ? ` · ${childGender}` : ""}</Text>
        </View>
      </View>

      {SECTIONS.map((sec) => {
        const done = sectionAnswered(sec);
        const count = sec.questions.filter((q) => answers[q.id]).length;
        return (
          <TouchableOpacity
            key={sec.key}
            style={[styles.reviewRow, { borderLeftColor: sec.color }]}
            onPress={() =>
              openSheet(`${sec.icon} ${sec.title}`, (
                <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
                  {sec.questions.map((q) => (
                    <View key={q.id} style={styles.sheetQRow}>
                      <Text style={styles.sheetQText}>{q.text}</Text>
                      <View style={[styles.sheetAnswerPill, { backgroundColor: answers[q.id] ? sec.color + "22" : "#F0F2F8" }]}>
                        <Text style={[styles.sheetAnswerText, { color: answers[q.id] ? sec.color : "#AAB0C0" }]}>
                          {answers[q.id] ?? "Not answered"}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              ))
            }
            activeOpacity={0.8}
          >
            <View style={styles.reviewLeft}>
              <View style={[styles.reviewIconBox, { backgroundColor: sec.color + "18" }]}>
                <Text style={{ fontSize: 18 }}>{sec.icon}</Text>
              </View>
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.reviewTitle}>{sec.title}</Text>
                <Text style={styles.reviewSub}>{count}/{sec.questions.length} answered</Text>
              </View>
            </View>
            <View style={[styles.reviewBadge, { backgroundColor: done ? sec.color + "18" : "#FFF0F0" }]}>
              <Text style={[styles.reviewBadgeText, { color: done ? sec.color : "#E84A5F" }]}>
                {done ? "✓ Done" : "Incomplete"}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  const renderResult = () => {
    const score = getScore(answers);
    const maxScore = totalAnswerable * 3;
    const result = getResultLevel(score, maxScore);
    const pct = Math.round((score / maxScore) * 100);

    return (
      <View>
        <View style={styles.stepHeader}>
          <Text style={styles.stepIcon}>🧠</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.stepTitle}>AI Screening Result</Text>
            <Text style={styles.stepSubtitle}>Based on {childName}'s responses.</Text>
          </View>
        </View>

        <View style={[styles.resultCard, { borderColor: result.color + "44" }]}>
          <View style={[styles.resultBadge, { backgroundColor: result.color + "1A" }]}>
            <Text style={[styles.resultBadgeText, { color: result.color }]}>{result.label}</Text>
          </View>
          <Text style={styles.resultScoreText}>Score: {score} / {maxScore}</Text>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${pct}%`, backgroundColor: result.color }]} />
          </View>
          <Text style={styles.barLabel}>{pct}% indicator presence</Text>
          <Text style={styles.resultDesc}>{result.desc}</Text>
        </View>

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerIcon}>⚠️</Text>
          <Text style={styles.disclaimerText}>
            This is not a medical diagnosis. Please consult a qualified healthcare professional for a comprehensive evaluation.
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.outlineBtn, { borderColor: Colors.AppColorSecondory }]}
          onPress={() =>
            openSheet("📊 Section Breakdown", (
              <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
                {SECTIONS.map((sec) => {
                  const s = sec.questions.reduce((a, q) => {
                    const v = answers[q.id];
                    return a + (v === "Always" ? 3 : v === "Sometimes" ? 2 : v === "Rarely" ? 1 : 0);
                  }, 0);
                  const mx = sec.questions.length * 3;
                  const sp = Math.round((s / mx) * 100);
                  return (
                    <View key={sec.key} style={{ marginBottom: 22 }}>
                      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 7 }}>
                        <Text style={{ fontSize: 15, fontWeight: "700", color: "#1A1D2E" }}>{sec.icon} {sec.title}</Text>
                        <Text style={{ color: sec.color, fontWeight: "800" }}>{sp}%</Text>
                      </View>
                      <View style={[styles.barTrack, { height: 8 }]}>
                        <View style={[styles.barFill, { width: `${sp}%`, backgroundColor: sec.color }]} />
                      </View>
                    </View>
                  );
                })}
              </View>
            ))
          }
          activeOpacity={0.8}
        >
          <Text style={{ color: Colors.AppColorSecondory, fontWeight: "700", fontSize: 15 }}>View Section Breakdown →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.restartBtn}
          onPress={() => {
            setStep(0); setAnswers({});
            setChildName(""); setChildAge(""); setChildGender("");
          }}
          activeOpacity={0.85}
        >
          <Text style={styles.restartBtnText}>↺  Start New Assessment</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderStep = () => {
    if (currentStepKey === "info") return renderInfo();
    if (currentSection) return renderSection(currentSection);
    if (currentStepKey === "review") return renderReview();
    if (currentStepKey === "result") return renderResult();
    return null;
  };

  // ── Main JSX ─────────────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F7FF" />

      {/* Header */}
      <View style={[styles.header, tablet && { paddingHorizontal: 36 }]}>
        <View style={{ width: 72 }}>
          {step > 0 && !isResultStep && (
            <TouchableOpacity onPress={goBack} style={styles.backBtn} activeOpacity={0.7}>
              <Text style={styles.backBtnText}>← Back</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={{ alignItems: "center" }}>
          {/* <Text style={styles.headerTitle}>AutiScreen</Text> */}
          <Text style={styles.headerSub}>Step {step + 1} of {STEPS.length}</Text>
        </View>
        <View style={{ width: 72 }} />
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${((step + 1) / STEPS.length) * 100}%`, backgroundColor: accentColor }]} />
      </View>

      {/* Step dots */}
      <View style={styles.dotsRow}>
        {STEPS.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === step && { backgroundColor: accentColor, width: 20, borderRadius: 4 },
              i < step && { backgroundColor: accentColor + "88" },
            ]}
          />
        ))}
      </View>

      {/* Chip strip — wrapped in a View with fixed height so it NEVER expands */}
      {!isResultStep && (
        <View style={styles.chipStrip}>
          <FlatList
            ref={chipListRef}
            data={CHIP_LABELS}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => String(i)}
            contentContainerStyle={{
              paddingHorizontal: tablet ? 36 : 16,
              alignItems: "center",
              paddingVertical: 6,
            }}
            renderItem={({ item, index }) => (
              <View
                style={[
                  styles.chip,
                  index === step && { backgroundColor: accentColor, borderColor: accentColor },
                  index < step && { backgroundColor: accentColor + "22", borderColor: accentColor + "55" },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    index === step && { color: "#fff" },
                    index < step && { color: accentColor },
                  ]}
                >
                  {index < step ? "✓ " : ""}{item}
                </Text>
              </View>
            )}
            getItemLayout={(_, index) => ({ length: 130, offset: 130 * index, index })}
          />
        </View>
      )}

      {/* Scrollable content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.scrollContent,
          tablet && { alignItems: "center" },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={[
            { width: tablet ? contentMaxWidth : "100%" },
            {
              opacity: slideAnim.interpolate({ inputRange: [0, 40], outputRange: [1, 0] }),
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {renderStep()}

          {!isResultStep && (
            <TouchableOpacity
              style={[styles.nextBtn, { backgroundColor: canProceed() ? accentColor : "#C8D2E8" }]}
              onPress={goNext}
              disabled={!canProceed()}
              activeOpacity={0.85}
            >
              <Text style={styles.nextBtnText}>
                {currentStepKey === "review" ? "Generate AI Result 🤖" : "Continue →"}
              </Text>
            </TouchableOpacity>
          )}
        </Animated.View>
      </ScrollView>

      {/* Bottom Sheet */}
      <BottomSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        title={sheetContent?.title ?? ""}
      >
        {sheetContent?.body}
      </BottomSheet>
    </SafeAreaView>
  );
};

AssessmentScreen.navigationOptions = navigationOptions;


export default AssessmentScreen;

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F7FF" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: 17, fontWeight: "800", color: "#1A1D2E", letterSpacing: -0.3 },
  headerSub: { fontSize: 11, color: "#9AA3BB", marginTop: 15,},
  backBtn: { paddingVertical: 4 },
  backBtnText: { color: Colors.AppColorSecondory, fontSize: 14, fontWeight: "700" },

  progressTrack: { height: 3, backgroundColor: "#E0E6F5" },
  progressFill: { height: 3 },

  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 4,
    gap: 5,
  },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#D8DFF0" },

  // KEY FIX: fixed height container prevents expansion
  chipStrip: {
    height: 48,
    overflow: "hidden",
    justifyContent: "center",
  },
  chip: {
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D8DFF0",
    backgroundColor: "#EDF0FA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  chipText: { fontSize: 12, fontWeight: "600", color: "#8A93A8" },

  scrollContent: { padding: 20, paddingBottom: 48 },

  stepHeader: { flexDirection: "row", alignItems: "center", marginBottom: 20, gap: 12 },
  stepIcon: { fontSize: 30 },
  stepTitle: { fontSize: 20, fontWeight: "800", color: "#1A1D2E", letterSpacing: -0.4 },
  stepSubtitle: { fontSize: 13, color: "#9AA3BB", marginTop: 2 },

  fieldLabel: {
    fontSize: 11, fontWeight: "800", color: "#6B748F",
    marginBottom: 7, textTransform: "uppercase", letterSpacing: 0.8,
  },
  input: {
    backgroundColor: "#fff",
    padding: 14, borderRadius: 14, marginBottom: 18,
    fontSize: 16, color: "#1A1D2E", borderWidth: 1.5,
    ...Platform.select({
      ios: { shadowColor: "#C0CCE8", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.14, shadowRadius: 6 },
      android: { elevation: 2 },
    }),
  },
  genderRow: { flexDirection: "row", gap: 10, marginBottom: 8 },
  genderBtn: {
    flex: 1, paddingVertical: 12, borderRadius: 12,
    borderWidth: 1.5, borderColor: "#D0D8EE", alignItems: "center", backgroundColor: "#fff",
  },
  genderBtnText: { fontSize: 14, fontWeight: "600", color: "#6B748F" },

  questionCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: 18,
    marginBottom: 14, borderLeftWidth: 4,
    ...Platform.select({
      ios: { shadowColor: "#C0CCE8", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8 },
      android: { elevation: 2 },
    }),
  },
  qNum: { fontSize: 10, fontWeight: "800", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 },
  qText: { fontSize: 15, color: "#1A1D2E", fontWeight: "600", marginBottom: 14, lineHeight: 22 },
  optionsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  optionChip: {
    paddingHorizontal: 16, paddingVertical: 9, borderRadius: 10,
    borderWidth: 1.5, borderColor: "#D0D8EE", backgroundColor: "#F4F7FF",
  },
  optionText: { fontSize: 13, fontWeight: "600", color: "#6B748F" },

  nextBtn: {
    padding: 17, borderRadius: 16, alignItems: "center", marginTop: 24,
    ...Platform.select({
      ios: { shadowColor: Colors.AppColorSecondory, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.28, shadowRadius: 10 },
      android: { elevation: 5 },
    }),
  },
  nextBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },

  childCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: 18,
    marginBottom: 18, flexDirection: "row", alignItems: "center",
    ...Platform.select({
      ios: { shadowColor: "#C0CCE8", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8 },
      android: { elevation: 2 },
    }),
  },
  childAvatarCircle: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: "#EDF0FA", justifyContent: "center", alignItems: "center",
  },
  childCardName: { fontSize: 18, fontWeight: "800", color: "#1A1D2E" },
  childCardMeta: { fontSize: 13, color: "#9AA3BB", marginTop: 3 },

  reviewRow: {
    backgroundColor: "#fff", borderRadius: 14, padding: 16, marginBottom: 10,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    borderLeftWidth: 4,
    ...Platform.select({
      ios: { shadowColor: "#C0CCE8", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6 },
      android: { elevation: 2 },
    }),
  },
  reviewLeft: { flexDirection: "row", alignItems: "center" },
  reviewIconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: "center", alignItems: "center" },
  reviewTitle: { fontSize: 15, fontWeight: "700", color: "#1A1D2E" },
  reviewSub: { fontSize: 12, color: "#9AA3BB", marginTop: 2 },
  reviewBadge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10 },
  reviewBadgeText: { fontSize: 12, fontWeight: "700" },

  resultCard: {
    backgroundColor: "#fff", borderRadius: 20, padding: 22, marginBottom: 18, borderWidth: 2,
    ...Platform.select({
      ios: { shadowColor: "#C0CCE8", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.14, shadowRadius: 12 },
      android: { elevation: 4 },
    }),
  },
  resultBadge: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, marginBottom: 14 },
  resultBadgeText: { fontSize: 16, fontWeight: "800" },
  resultScoreText: { fontSize: 13, color: "#9AA3BB", marginBottom: 10 },
  barTrack: { height: 10, backgroundColor: "#EDF0FA", borderRadius: 5, overflow: "hidden", marginBottom: 6 },
  barFill: { height: 10, borderRadius: 5 },
  barLabel: { fontSize: 11, color: "#B0BAD0", marginBottom: 14 },
  resultDesc: { fontSize: 14, color: "#6B748F", lineHeight: 22 },

  disclaimer: {
    flexDirection: "row", gap: 10, backgroundColor: "#FFF6EE",
    borderRadius: 14, padding: 14, marginBottom: 16, alignItems: "flex-start",
  },
  disclaimerIcon: { fontSize: 16 },
  disclaimerText: { flex: 1, fontSize: 12, color: "#C07830", lineHeight: 18 },

  outlineBtn: { borderWidth: 1.5, borderRadius: 14, padding: 16, alignItems: "center", marginBottom: 12 },
  restartBtn: { backgroundColor: "#1A1D2E", padding: 16, borderRadius: 14, alignItems: "center" },
  restartBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },

  // Bottom Sheet
  overlay: { flex: 1, backgroundColor: "rgba(8,12,30,0.52)", justifyContent: "flex-end" },
  sheet: {
    backgroundColor: "#fff",
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.12, shadowRadius: 18 },
      android: { elevation: 24 },
    }),
  },
  sheetDragArea: { paddingBottom: 4 },
  sheetHandle: {
    width: 38, height: 4, backgroundColor: "#D0D8EE",
    borderRadius: 2, alignSelf: "center", marginTop: 12, marginBottom: 6,
  },
  sheetHeader: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 20, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: "#EDF0FA",
  },
  sheetTitle: { fontSize: 16, fontWeight: "800", color: "#1A1D2E" },
  closeBtn: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: "#EDF0FA", alignItems: "center", justifyContent: "center",
  },
  closeBtnText: { fontSize: 12, color: "#6B748F", fontWeight: "700" },
  sheetQRow: { marginBottom: 18 },
  sheetQText: { fontSize: 14, color: "#1A1D2E", fontWeight: "600", marginBottom: 8, lineHeight: 20 },
  sheetAnswerPill: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 5, borderRadius: 10 },
  sheetAnswerText: { fontSize: 13, fontWeight: "700" },
});