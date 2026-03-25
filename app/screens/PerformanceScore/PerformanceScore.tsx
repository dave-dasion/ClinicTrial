import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Image,
  Animated,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import navigationOptions from './PerformanceScore.navigationOptions';

const { width, height } = Dimensions.get('window');

interface TrialData {
  id: string;
  name: string;
  phase: string;
  status: string;
  progress: number;
}

interface Appointment {
  id: string;
  date: string;
  time: string;
  type: string;
  location: string;
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  nextDose: string;
}

const PatientDashboard: React.FC = () => {
  const trialDetailsSheet = useRef<RBSheet>(null);
  const appointmentSheet = useRef<RBSheet>(null);
  const medicationSheet = useRef<RBSheet>(null);
  const healthMetricsSheet = useRef<RBSheet>(null);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const headerAnim = useRef(new Animated.Value(-100)).current;
  const statsAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const [selectedTrial, setSelectedTrial] = useState<TrialData | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);

  useEffect(() => {
    // Entrance animations sequence
    Animated.parallel([
      Animated.timing(headerAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Stats cards stagger animation
    Animated.stagger(150, [
      Animated.spring(statsAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Pulse animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Mock data
  const patientInfo = {
    name: 'Sarah Johnson',
    id: 'PT-2024-0157',
    avatar: 'https://i.pravatar.cc/150?img=45',
  };

  const activeTrials: TrialData[] = [
    {
      id: '1',
      name: 'Cardio Health Study',
      phase: 'Phase III',
      status: 'Active',
      progress: 65,
    },
    {
      id: '2',
      name: 'Diabetes Prevention Trial',
      phase: 'Phase II',
      status: 'Active',
      progress: 42,
    },
  ];

  const upcomingAppointments: Appointment[] = [
    {
      id: '1',
      date: 'Feb 5, 2026',
      time: '10:00 AM',
      type: 'Follow-up Visit',
      location: 'Research Center A',
    },
    {
      id: '2',
      date: 'Feb 12, 2026',
      time: '2:30 PM',
      type: 'Lab Work',
      location: 'Clinical Lab B',
    },
  ];

  const medications: Medication[] = [
    {
      id: '1',
      name: 'Trial Med A',
      dosage: '50mg',
      frequency: 'Twice daily',
      nextDose: 'Today, 6:00 PM',
    },
    {
      id: '2',
      name: 'Trial Med B',
      dosage: '100mg',
      frequency: 'Once daily',
      nextDose: 'Tomorrow, 8:00 AM',
    },
  ];

  const healthMetrics = [
    { label: 'Blood Pressure', value: '120/80', status: 'normal', unit: 'mmHg', icon: '❤️' },
    { label: 'Heart Rate', value: '72', status: 'normal', unit: 'bpm', icon: '💓' },
    { label: 'Blood Sugar', value: '95', status: 'normal', unit: 'mg/dL', icon: '🩸' },
    { label: 'Weight', value: '68.5', status: 'stable', unit: 'kg', icon: '⚖️' },
  ];

  const openTrialDetails = (trial: TrialData) => {
    setSelectedTrial(trial);
    trialDetailsSheet.current?.open();
  };

  const openAppointmentDetails = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    appointmentSheet.current?.open();
  };

  const openMedicationDetails = (medication: Medication) => {
    setSelectedMedication(medication);
    medicationSheet.current?.open();
  };

  // Animated card component
  const AnimatedCard: React.FC<{
    children: React.ReactNode;
    delay?: number;
    onPress?: () => void;
  }> = ({ children, delay = 0, onPress }) => {
    const cardScale = useRef(new Animated.Value(0.95)).current;
    const cardOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.spring(cardScale, {
            toValue: 1,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          }),
          Animated.timing(cardOpacity, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    }, []);

    const handlePressIn = () => {
      Animated.spring(cardScale, {
        toValue: 0.96,
        tension: 100,
        friction: 3,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(cardScale, {
        toValue: 1,
        tension: 100,
        friction: 3,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Animated.View
        style={{
          opacity: cardOpacity,
          transform: [{ scale: cardScale }],
        }}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={onPress}
        >
          {children}
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      
      {/* Animated Header */}
      <Animated.View
        style={[
          styles.headerContainer,
          {
            transform: [{ translateY: headerAnim }],
          },
        ]}
      >
        <View style={styles.headerGradient}>
          <View style={styles.headerBackgroundPattern} />
          <View style={styles.headerContent}>
            <Animated.View
              style={{
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              }}
            >
              <Text style={styles.headerGreeting}>Welcome back,</Text>
              <Text style={styles.headerName}>{patientInfo.name}</Text>
              <Text style={styles.headerSubtext}>ID: {patientInfo.id}</Text>
            </Animated.View>
            <Animated.View
              style={{
                transform: [{ scale: pulseAnim }],
              }}
            >
              <View style={styles.avatarContainer}>
                <View style={styles.avatarGlow} />
                <Image source={{ uri: patientInfo.avatar }} style={styles.avatar} />
                <View style={styles.onlineIndicator} />
              </View>
            </Animated.View>
          </View>
        </View>
      </Animated.View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Animated Quick Stats */}
        <Animated.View
          style={[
            styles.statsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }, { scale: statsAnim }],
            },
          ]}
        >
          {[
            { number: '2', label: 'Active Trials', color: '#3B82F6' },
            { number: '3', label: 'This Month', color: '#8B5CF6' },
            { number: '95%', label: 'Compliance', color: '#10B981' },
          ].map((stat, index) => (
            <Animated.View
              key={index}
              style={[
                styles.statCard,
                {
                  transform: [
                    {
                      translateY: slideAnim.interpolate({
                        inputRange: [0, 50],
                        outputRange: [0, 50 + index * 10],
                      }),
                    },
                  ],
                },
              ]}
            >
              <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}15` }]}>
                <View style={[styles.statIconDot, { backgroundColor: stat.color }]} />
              </View>
              <Text style={[styles.statNumber, { color: stat.color }]}>{stat.number}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Animated.View>
          ))}
        </Animated.View>

        {/* Active Trials */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Active Trials</Text>
              <View style={styles.sectionUnderline} />
            </View>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAll}>See All</Text>
              <Text style={styles.seeAllArrow}>→</Text>
            </TouchableOpacity>
          </View>
          {activeTrials.map((trial, index) => (
            <AnimatedCard
              key={trial.id}
              delay={index * 100}
              onPress={() => openTrialDetails(trial)}
            >
              <View style={styles.trialCard}>
                <View style={styles.trialCardGlow} />
                <View style={styles.trialHeader}>
                  <View style={styles.trialInfo}>
                    <Text style={styles.trialName}>{trial.name}</Text>
                    <Text style={styles.trialPhase}>{trial.phase}</Text>
                  </View>
                  <View style={styles.statusBadge}>
                    <Animated.View
                      style={[
                        styles.statusDot,
                        {
                          transform: [{ scale: pulseAnim }],
                        },
                      ]}
                    />
                    <Text style={styles.statusText}>{trial.status}</Text>
                  </View>
                </View>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <Animated.View
                      style={[
                        styles.progressFill,
                        {
                          width: `${trial.progress}%`,
                        },
                      ]}
                    >
                      <View style={styles.progressShimmer} />
                    </Animated.View>
                  </View>
                  <Text style={styles.progressText}>{trial.progress}%</Text>
                </View>
              </View>
            </AnimatedCard>
          ))}
        </Animated.View>

        {/* Upcoming Appointments */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
              <View style={styles.sectionUnderline} />
            </View>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAll}>See All</Text>
              <Text style={styles.seeAllArrow}>→</Text>
            </TouchableOpacity>
          </View>
          {upcomingAppointments.map((appointment, index) => (
            <AnimatedCard
              key={appointment.id}
              delay={index * 100 + 200}
              onPress={() => openAppointmentDetails(appointment)}
            >
              <View style={styles.appointmentCard}>
                <View style={styles.appointmentIconContainer}>
                  <Text style={styles.appointmentIconText}>📅</Text>
                  <View style={styles.appointmentIconPulse} />
                </View>
                <View style={styles.appointmentInfo}>
                  <Text style={styles.appointmentType}>{appointment.type}</Text>
                  <Text style={styles.appointmentDateTime}>
                    {appointment.date} • {appointment.time}
                  </Text>
                  <Text style={styles.appointmentLocation}>📍 {appointment.location}</Text>
                </View>
                <View style={styles.appointmentArrowContainer}>
                  <Text style={styles.appointmentArrow}>›</Text>
                </View>
              </View>
            </AnimatedCard>
          ))}
        </Animated.View>

        {/* Medications */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Medications</Text>
              <View style={styles.sectionUnderline} />
            </View>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAll}>See All</Text>
              <Text style={styles.seeAllArrow}>→</Text>
            </TouchableOpacity>
          </View>
          {medications.map((medication, index) => (
            <AnimatedCard
              key={medication.id}
              delay={index * 100 + 300}
              onPress={() => openMedicationDetails(medication)}
            >
              <View style={styles.medicationCard}>
                <View style={styles.medicationIconContainer}>
                  <Text style={styles.medicationIconText}>💊</Text>
                  <View style={styles.medicationBadge}>
                    <Text style={styles.medicationBadgeText}>!</Text>
                  </View>
                </View>
                <View style={styles.medicationInfo}>
                  <Text style={styles.medicationName}>{medication.name}</Text>
                  <Text style={styles.medicationDosage}>
                    {medication.dosage} • {medication.frequency}
                  </Text>
                  <View style={styles.medicationNextContainer}>
                    <View style={styles.medicationNextDot} />
                    <Text style={styles.medicationNext}>Next: {medication.nextDose}</Text>
                  </View>
                </View>
              </View>
            </AnimatedCard>
          ))}
        </Animated.View>

        {/* Health Metrics */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Health Metrics</Text>
              <View style={styles.sectionUnderline} />
            </View>
            <TouchableOpacity
              style={styles.seeAllButton}
              onPress={() => healthMetricsSheet.current?.open()}
            >
              <Text style={styles.seeAll}>View All</Text>
              <Text style={styles.seeAllArrow}>→</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.metricsGrid}>
            {healthMetrics.map((metric, index) => (
              <AnimatedCard key={index} delay={index * 100 + 400}>
                <View style={styles.metricCard}>
                  <View style={styles.metricHeader}>
                    <Text style={styles.metricIcon}>{metric.icon}</Text>
                    <View style={[styles.metricStatus, styles.metricStatusNormal]}>
                      <Text style={styles.metricStatusText}>{metric.status}</Text>
                    </View>
                  </View>
                  <Text style={styles.metricLabel}>{metric.label}</Text>
                  <View style={styles.metricValueContainer}>
                    <Text style={styles.metricValue}>{metric.value}</Text>
                    <Text style={styles.metricUnit}>{metric.unit}</Text>
                  </View>
                </View>
              </AnimatedCard>
            ))}
          </View>
        </Animated.View>

        <View style={{ height: 30 }} />
      </ScrollView>

      {/* Trial Details Bottom Sheet */}
      <RBSheet
        ref={trialDetailsSheet}
        height={600}
        openDuration={300}
        closeDuration={250}
        customStyles={{
          container: styles.bottomSheet,
          draggableIcon: styles.draggableIcon,
        }}
      >
        <ScrollView style={styles.sheetContent} showsVerticalScrollIndicator={false}>
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>{selectedTrial?.name}</Text>
            <TouchableOpacity style={styles.sheetCloseButton}>
              <Text style={styles.sheetCloseText}>✕</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.sheetDivider} />

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Phase</Text>
            <View style={styles.sheetValueContainer}>
              <View style={styles.sheetValueDot} />
              <Text style={styles.sheetValue}>{selectedTrial?.phase}</Text>
            </View>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Status</Text>
            <View style={styles.sheetStatusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.sheetStatusText}>{selectedTrial?.status}</Text>
            </View>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Progress</Text>
            <View style={styles.sheetProgressContainer}>
              <View style={styles.sheetProgressBar}>
                <View
                  style={[styles.sheetProgressFill, { width: `${selectedTrial?.progress}%` }]}
                >
                  <View style={styles.progressShimmer} />
                </View>
              </View>
              <Text style={styles.sheetProgressText}>{selectedTrial?.progress}%</Text>
            </View>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Description</Text>
            <Text style={styles.sheetDescription}>
              This clinical trial aims to evaluate the efficacy and safety of a novel
              treatment approach. Participants are monitored regularly with comprehensive
              health assessments and follow-up appointments.
            </Text>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Next Milestone</Text>
            <View style={styles.milestoneCard}>
              <Text style={styles.milestoneIcon}>🎯</Text>
              <View>
                <Text style={styles.milestoneTitle}>Month 6 Assessment</Text>
                <Text style={styles.milestoneDate}>Feb 15, 2026</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.sheetButton}>
            <Text style={styles.sheetButtonText}>View Full Details</Text>
            <Text style={styles.sheetButtonArrow}>→</Text>
          </TouchableOpacity>
        </ScrollView>
      </RBSheet>

      {/* Appointment Details Bottom Sheet */}
      <RBSheet
        ref={appointmentSheet}
        height={550}
        openDuration={300}
        closeDuration={250}
        customStyles={{
          container: styles.bottomSheet,
          draggableIcon: styles.draggableIcon,
        }}
      >
        <ScrollView style={styles.sheetContent} showsVerticalScrollIndicator={false}>
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>{selectedAppointment?.type}</Text>
            <TouchableOpacity style={styles.sheetCloseButton}>
              <Text style={styles.sheetCloseText}>✕</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.sheetDivider} />

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Date & Time</Text>
            <View style={styles.dateTimeCard}>
              <View style={styles.dateTimeIcon}>
                <Text>🗓️</Text>
              </View>
              <View>
                <Text style={styles.sheetValue}>
                  {selectedAppointment?.date} at {selectedAppointment?.time}
                </Text>
                <Text style={styles.sheetSubtext}>Add to calendar</Text>
              </View>
            </View>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Location</Text>
            <View style={styles.locationCard}>
              <Text style={styles.locationIcon}>📍</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.sheetValue}>{selectedAppointment?.location}</Text>
                <Text style={styles.sheetSubtext}>Building A, Floor 3, Room 302</Text>
              </View>
            </View>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Physician</Text>
            <View style={styles.physicianCard}>
              <View style={styles.physicianAvatar}>
                <Text style={styles.physicianInitials}>MC</Text>
              </View>
              <View>
                <Text style={styles.sheetValue}>Dr. Michael Chen</Text>
                <Text style={styles.sheetSubtext}>Principal Investigator</Text>
              </View>
            </View>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Preparation Instructions</Text>
            <View style={styles.instructionsCard}>
              {[
                'Fast for 8 hours before appointment',
                'Bring your medication log',
                'Wear comfortable clothing',
                'Arrive 15 minutes early',
              ].map((instruction, index) => (
                <View key={index} style={styles.instructionItem}>
                  <View style={styles.instructionCheckbox} />
                  <Text style={styles.instructionText}>{instruction}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.sheetButtonRow}>
            <TouchableOpacity style={styles.sheetButtonSecondary}>
              <Text style={styles.sheetButtonSecondaryText}>Reschedule</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sheetButton}>
              <Text style={styles.sheetButtonText}>Confirm</Text>
              <Text style={styles.sheetButtonArrow}>✓</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </RBSheet>

      {/* Medication Details Bottom Sheet */}
      <RBSheet
        ref={medicationSheet}
        height={650}
        openDuration={300}
        closeDuration={250}
        customStyles={{
          container: styles.bottomSheet,
          draggableIcon: styles.draggableIcon,
        }}
      >
        <ScrollView style={styles.sheetContent} showsVerticalScrollIndicator={false}>
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>{selectedMedication?.name}</Text>
            <TouchableOpacity style={styles.sheetCloseButton}>
              <Text style={styles.sheetCloseText}>✕</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.sheetDivider} />

          <View style={styles.medicationOverview}>
            <View style={styles.medicationOverviewItem}>
              <Text style={styles.medicationOverviewLabel}>Dosage</Text>
              <Text style={styles.medicationOverviewValue}>{selectedMedication?.dosage}</Text>
            </View>
            <View style={styles.medicationOverviewDivider} />
            <View style={styles.medicationOverviewItem}>
              <Text style={styles.medicationOverviewLabel}>Frequency</Text>
              <Text style={styles.medicationOverviewValue}>{selectedMedication?.frequency}</Text>
            </View>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Next Dose</Text>
            <View style={styles.nextDoseCard}>
              <View style={styles.nextDoseIcon}>
                <Text>⏰</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.nextDoseTime}>{selectedMedication?.nextDose}</Text>
                <Text style={styles.nextDoseSubtext}>Set reminder</Text>
              </View>
              <View style={styles.nextDoseBadge}>
                <Text style={styles.nextDoseBadgeText}>Soon</Text>
              </View>
            </View>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Instructions</Text>
            <View style={styles.instructionsCard}>
              <Text style={styles.sheetDescription}>
                Take with food. Do not crush or chew tablets. Swallow whole with a full glass
                of water. If you miss a dose, take it as soon as you remember unless it's
                almost time for your next dose.
              </Text>
            </View>
          </View>

          <View style={styles.sheetSection}>
            <Text style={styles.sheetLabel}>Side Effects to Monitor</Text>
            <View style={styles.sideEffectsGrid}>
              {['Headache', 'Dizziness', 'Nausea', 'Fatigue'].map((effect, index) => (
                <View key={index} style={styles.sideEffectTag}>
                  <Text style={styles.sideEffectText}>{effect}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.sheetButtonRow}>
            <TouchableOpacity style={styles.sheetButtonSecondary}>
              <Text style={styles.sheetButtonSecondaryText}>Report Issue</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sheetButton}>
              <Text style={styles.sheetButtonText}>Mark Taken</Text>
              <Text style={styles.sheetButtonArrow}>✓</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </RBSheet>

      {/* Health Metrics Bottom Sheet */}
      <RBSheet
        ref={healthMetricsSheet}
        height={650}
        openDuration={300}
        closeDuration={250}
        customStyles={{
          container: styles.bottomSheet,
          draggableIcon: styles.draggableIcon,
        }}
      >
        <ScrollView style={styles.sheetContent} showsVerticalScrollIndicator={false}>
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Health Metrics Overview</Text>
            <TouchableOpacity style={styles.sheetCloseButton}>
              <Text style={styles.sheetCloseText}>✕</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.sheetDivider} />

          {healthMetrics.map((metric, index) => (
            <View key={index} style={styles.metricDetailCard}>
              <View style={styles.metricDetailHeader}>
                <View style={styles.metricDetailIcon}>
                  <Text style={styles.metricDetailIconText}>{metric.icon}</Text>
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.metricDetailLabel}>{metric.label}</Text>
                  <Text style={styles.metricLastUpdated}>Last updated: Today, 9:30 AM</Text>
                </View>
                <View style={[styles.metricDetailStatus, styles.metricStatusNormal]}>
                  <Text style={styles.metricStatusText}>{metric.status}</Text>
                </View>
              </View>
              <View style={styles.metricDetailValue}>
                <Text style={styles.metricDetailNumber}>{metric.value}</Text>
                <Text style={styles.metricDetailUnit}>{metric.unit}</Text>
              </View>
              <View style={styles.metricTrendContainer}>
                <View style={styles.metricTrendLine}>
                  <View style={styles.metricTrendDot} />
                  <View style={[styles.metricTrendDot, { opacity: 0.7 }]} />
                  <View style={[styles.metricTrendDot, { opacity: 0.5 }]} />
                  <View style={[styles.metricTrendDot, { opacity: 0.3 }]} />
                </View>
                <Text style={styles.metricTrendText}>Stable trend</Text>
              </View>
            </View>
          ))}

          <TouchableOpacity style={styles.sheetButton}>
            <Text style={styles.sheetButtonText}>Log New Measurement</Text>
            <Text style={styles.sheetButtonArrow}>+</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.sheetButtonSecondary}>
            <Text style={styles.sheetButtonSecondaryText}>View Full History</Text>
          </TouchableOpacity>
        </ScrollView>
      </RBSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E1A',
  },
  headerContainer: {
    overflow: 'hidden',
  },
  headerGradient: {
    paddingTop: 50,
    paddingBottom: 40,
    paddingHorizontal: 20,
    backgroundColor: '#0F172A',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    position: 'relative',
    overflow: 'hidden',
  },
  headerBackgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1E293B',
    opacity: 0.3,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
  },
  headerGreeting: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  headerName: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
    marginTop: 4,
    letterSpacing: -0.5,
  },
  headerSubtext: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 4,
    fontFamily: 'monospace',
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarGlow: {
    position: 'absolute',
    top: -5,
    left: -5,
    right: -5,
    bottom: -5,
    backgroundColor: '#3B82F6',
    borderRadius: 40,
    opacity: 0.2,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: '#1E40AF',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#10B981',
    borderWidth: 3,
    borderColor: '#0F172A',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -25,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statIconDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statNumber: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'center',
    fontWeight: '500',
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F1F5F9',
    letterSpacing: -0.5,
  },
  sectionUnderline: {
    width: 40,
    height: 3,
    backgroundColor: '#3B82F6',
    borderRadius: 2,
    marginTop: 4,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAll: {
    fontSize: 14,
    color: '#60A5FA',
    fontWeight: '600',
  },
  seeAllArrow: {
    fontSize: 16,
    color: '#60A5FA',
    fontWeight: '600',
  },
  trialCard: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
    position: 'relative',
    overflow: 'hidden',
  },
  trialCardGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#3B82F6',
  },
  trialHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  trialInfo: {
    flex: 1,
  },
  trialName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  trialPhase: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '500',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#064E3B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '700',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 10,
    backgroundColor: '#0F172A',
    borderRadius: 5,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#334155',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 5,
    position: 'relative',
    overflow: 'hidden',
  },
  progressShimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#60A5FA',
    minWidth: 45,
    textAlign: 'right',
  },
  appointmentCard: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  appointmentIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1E3A8A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    position: 'relative',
  },
  appointmentIconText: {
    fontSize: 24,
  },
  appointmentIconPulse: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#3B82F6',
    opacity: 0.3,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentType: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  appointmentDateTime: {
    fontSize: 13,
    color: '#60A5FA',
    marginBottom: 4,
    fontWeight: '600',
  },
  appointmentLocation: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  appointmentArrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  appointmentArrow: {
    fontSize: 20,
    color: '#60A5FA',
    fontWeight: '300',
  },
  medicationCard: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  medicationIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#713F12',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    position: 'relative',
  },
  medicationIconText: {
    fontSize: 24,
  },
  medicationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#1E293B',
  },
  medicationBadgeText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  medicationInfo: {
    flex: 1,
  },
  medicationName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  medicationDosage: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 6,
    fontWeight: '500',
  },
  medicationNextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  medicationNextDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EF4444',
  },
  medicationNext: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '700',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCard: {
    width: (width - 52) / 2,
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#334155',
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricIcon: {
    fontSize: 28,
  },
  metricStatus: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  metricStatusNormal: {
    backgroundColor: '#064E3B',
    borderWidth: 1,
    borderColor: '#10B981',
  },
  metricStatusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#10B981',
    textTransform: 'uppercase',
  },
  metricLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 8,
    fontWeight: '600',
  },
  metricValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  metricValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#F1F5F9',
    letterSpacing: -0.5,
  },
  metricUnit: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 4,
    fontWeight: '500',
  },
  bottomSheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#1E293B',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#334155',
  },
  draggableIcon: {
    backgroundColor: '#475569',
    width: 40,
    height: 5,
    borderRadius: 3,
  },
  sheetContent: {
    padding: 24,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sheetTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#F1F5F9',
    letterSpacing: -0.5,
    flex: 1,
  },
  sheetCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  sheetCloseText: {
    fontSize: 18,
    color: '#94A3B8',
    fontWeight: '600',
  },
  sheetDivider: {
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 20,
  },
  sheetSection: {
    marginBottom: 24,
  },
  sheetLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sheetValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sheetValueDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
  },
  sheetValue: {
    fontSize: 17,
    color: '#F1F5F9',
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  sheetSubtext: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    fontWeight: '500',
  },
  sheetStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#064E3B',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  sheetStatusText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '700',
  },
  sheetProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sheetProgressBar: {
    flex: 1,
    height: 12,
    backgroundColor: '#0F172A',
    borderRadius: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#334155',
  },
  sheetProgressFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 6,
  },
  sheetProgressText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#60A5FA',
    minWidth: 50,
    textAlign: 'right',
  },
  sheetDescription: {
    fontSize: 14,
    color: '#CBD5E1',
    lineHeight: 22,
    fontWeight: '400',
  },
  milestoneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  milestoneIcon: {
    fontSize: 32,
  },
  milestoneTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 4,
  },
  milestoneDate: {
    fontSize: 13,
    color: '#60A5FA',
    fontWeight: '600',
  },
  sheetButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  sheetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  sheetButtonArrow: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  sheetButtonSecondary: {
    backgroundColor: '#0F172A',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  sheetButtonSecondaryText: {
    color: '#60A5FA',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  sheetButtonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  dateTimeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  dateTimeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1E3A8A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  locationIcon: {
    fontSize: 28,
  },
  physicianCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  physicianAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#8B5CF6',
  },
  physicianInitials: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  instructionsCard: {
    backgroundColor: '#0F172A',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  instructionCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#3B82F6',
    backgroundColor: '#0F172A',
  },
  instructionText: {
    fontSize: 14,
    color: '#CBD5E1',
    flex: 1,
    fontWeight: '500',
  },
  medicationOverview: {
    flexDirection: 'row',
    backgroundColor: '#0F172A',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  medicationOverviewItem: {
    flex: 1,
    alignItems: 'center',
  },
  medicationOverviewLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 8,
    fontWeight: '600',
  },
  medicationOverviewValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F1F5F9',
  },
  medicationOverviewDivider: {
    width: 1,
    backgroundColor: '#334155',
    marginHorizontal: 16,
  },
  nextDoseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  nextDoseIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#7C2D12',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextDoseTime: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 4,
  },
  nextDoseSubtext: {
    fontSize: 12,
    color: '#60A5FA',
    fontWeight: '600',
  },
  nextDoseBadge: {
    backgroundColor: '#7C2D12',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DC2626',
  },
  nextDoseBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#DC2626',
    textTransform: 'uppercase',
  },
  sideEffectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sideEffectTag: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  sideEffectText: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '600',
  },
  metricDetailCard: {
    backgroundColor: '#0F172A',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  metricDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  metricDetailIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1E3A8A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricDetailIconText: {
    fontSize: 20,
  },
  metricDetailLabel: {
    fontSize: 15,
    color: '#F1F5F9',
    fontWeight: '700',
    marginBottom: 2,
  },
  metricLastUpdated: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
  },
  metricDetailStatus: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  metricDetailValue: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  metricDetailNumber: {
    fontSize: 32,
    fontWeight: '800',
    color: '#F1F5F9',
    letterSpacing: -1,
  },
  metricDetailUnit: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 6,
    fontWeight: '600',
  },
  metricTrendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metricTrendLine: {
    flexDirection: 'row',
    gap: 4,
  },
  metricTrendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  metricTrendText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
});


PatientDashboard.navigationOptions = navigationOptions;


export default PatientDashboard;