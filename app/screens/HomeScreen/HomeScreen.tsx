import React, { useEffect, useState } from "react";
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Text,
  Dimensions,
  Platform,
  Linking,
  StatusBar,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";

import { Colors, Font } from "style";
import { NavStatelessComponent } from "interfaces";

import navigationOptions from "./HomeScreen.navigationOptions";

const { width, height } = Dimensions.get("window");

const HomeScreen: NavStatelessComponent = () => {
  const navigation = useNavigation();
  const [token, setToken] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState<string | null>(null);

  useEffect(() => {
    const retrieveToken = async () => {
      try {
        const storedToken = await AsyncStorage.getItem("REFRESH_TOKEN");
        const value = await AsyncStorage.getItem("isAdmin");
        setIsAdmin(value);
        setToken(storedToken);
      } catch (error) {
        console.error("Error retrieving token:", error);
      }
    };
    retrieveToken();
  }, []);

  const handlePress = (tab: string) => {
    navigation.navigate(tab as never);
  };

  const openHomeScreen = () => {
    if (isAdmin === "3") {
      navigation.reset({
        index: 0,
        routes: [{ name: "AdminPage" as never }],
      });
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: "BottomTab" as never }],
      });
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      {/* ── HEADER ── */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Autism Screening & Support</Text>
        <View style={styles.backBtn} />
      </View>

      {/* ── HERO BAND ── */}
      <View style={styles.heroBand}>
        <View style={styles.heroDot} />
        <Text style={styles.brandText}>AutismCare</Text>
        <View style={styles.heroDot} />
      </View>

      {/* ── SPLASH IMAGE ── */}
      <View style={styles.splashWrapper}>
        <Image
          style={styles.splashImg}
          source={require("../../../assets/images/AutismCareSplash.png")}
        />
      </View>

      {/* ── MIC BUTTON ── */}
      <View style={styles.micWrapper}>
        <TouchableOpacity
          style={styles.micOuter}
          activeOpacity={0.85}
          onPress={() =>
            token == null
              ? navigation.navigate("LoginScreen" as never)
              : navigation.navigate("Recoder" as never)
          }
        >
          <View style={styles.micInner}>
            <Image
              style={styles.microphoneIcon}
              source={require("../../../assets/images/mike.png")}
            />
          </View>
        </TouchableOpacity>
        <Text style={styles.micLabel}>Tap to Screen</Text>
      </View>

      {/* ── NMF LOGO ── */}
      <Image
        style={styles.nmfImage}
        source={require("../../../assets/images/logos/nmf.png")}
      />

      {/* ── QUICK ACTIONS ── */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.actionBtnLeft]}
          onPress={() => Linking.openURL(`tel:${911}`)}
        >
          <Ionicons name="call-outline" size={16} color={Colors.white} />
          <Text style={styles.actionText}>Call 911</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.actionBtnCenter]}
          onPress={() => navigation.navigate("VoiceChat" as never)}
        >
          <Ionicons name="chatbubble-ellipses-outline" size={16} color={Colors.white} />
          <Text style={styles.actionText}>Talk to me!</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.actionBtnRight]}
          onPress={() => navigation.navigate("TeamScreen" as never)}
        >
          <Ionicons name="people-outline" size={16} color={Colors.white} />
          <Text style={styles.actionText}>My Family</Text>
        </TouchableOpacity>
      </View>

      {/* ── BOTTOM TAB ── */}
      <View style={styles.bottomTab}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.tabBtn}
            onPress={() =>
              token ? openHomeScreen() : handlePress(tab.nav)
            }
          >
            <View style={styles.tabIconWrap}>
              {tab.type === "Ionicons" && (
                <Ionicons name={tab.icon} size={22} color={Colors.AppColor} />
              )}
              {tab.type === "MaterialCommunityIcons" && (
                <MaterialCommunityIcons name={tab.icon} size={22} color={Colors.AppColor} />
              )}
              {tab.type === "FontAwesome5" && (
                <FontAwesome5 name={tab.icon} size={19} color={Colors.AppColor} />
              )}
            </View>
            <Text style={styles.tabLabel}>{tab.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

/* ── TABS DATA (unchanged) ── */
const tabs = [
  { name: "Assessment",  icon: "clipboard-text-outline", type: "MaterialCommunityIcons", nav: "LoginScreen" },
  { name: "Screening",   icon: "brain",                  type: "MaterialCommunityIcons", nav: "LoginScreen" },
  { name: "Therapy",     icon: "hand-holding-heart",     type: "FontAwesome5",           nav: "LoginScreen" },
  { name: "Care Plan",   icon: "heart-circle-outline",   type: "MaterialCommunityIcons", nav: "LoginScreen" },
  { name: "Settings",    icon: "settings-outline",       type: "Ionicons",               nav: "LoginScreen" },
];

/* ── STYLES ── */
const BOTTOM_TAB_H = 74;
const QUICK_ROW_H  = 54;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#f7f8fc",
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 54 : 18,
    paddingBottom: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: "#eceef4",
  },
  backBtn: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    height: 20,
    width: 20,
    tintColor: Colors.AppColor,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1f36",
    letterSpacing: 0.2,
  },

  /* Hero band */
  heroBand: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    backgroundColor: Colors.AppColor,
    gap: 10,
  },
  heroDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.55)",
  },
  brandText: {
    fontSize: 26,
    fontWeight: "800",
    color: Colors.white,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },

  /* Splash */
  splashWrapper: {
    alignItems: "center",
    justifyContent: "center",
    height: height * 0.34,
    backgroundColor: "#f7f8fc",
  },
  splashImg: {
    height: "100%",
    width: width * 0.82,
    resizeMode: "contain",
  },

  /* Mic */
  micWrapper: {
    alignItems: "center",
    marginTop: 4,
    marginBottom: 14,
  },
  micOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(0,122,255,0.10)",  /* soft halo – will follow AppColor at runtime */
    justifyContent: "center",
    alignItems: "center",
    shadowColor: Colors.AppColor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 10,
  },
  micInner: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.AppColor,
    justifyContent: "center",
    alignItems: "center",
  },
  microphoneIcon: {
    height: 52,
    width: 52,
    resizeMode: "contain",
    tintColor: Colors.white,
  },
  micLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "600",
    color: Colors.AppColor,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },

  /* NMF */
  nmfImage: {
    height: 130,
    width: 260,
    resizeMode: "contain",
    alignSelf: "center",
    // tintColor: "#9ba3bf",
    marginBottom: 10,
  },

  /* Quick actions */
  quickActions: {
    flexDirection: "row",
    marginHorizontal: 16,
    gap: 8,
    marginBottom: 6,
    position: "absolute",
    bottom: BOTTOM_TAB_H + 10,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    height: QUICK_ROW_H,
    borderRadius: 14,
    backgroundColor: Colors.AppColor,
    shadowColor: Colors.AppColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 5,
  },
  actionBtnLeft:   {},
  actionBtnCenter: {},
  actionBtnRight:  {},
  actionText: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.white,
    letterSpacing: 0.2,
  },

  /* Bottom tab */
  bottomTab: {
    flexDirection: "row",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: BOTTOM_TAB_H,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: "#eceef4",
    paddingBottom: Platform.OS === "ios" ? 14 : 4,
    paddingTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 12,
  },
  tabBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  tabIconWrap: {
    width: 38,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  tabLabel: {
    fontSize: 9.5,
    fontWeight: "600",
    color: "#4a5068",
    letterSpacing: 0.1,
  },
});

HomeScreen.navigationOptions = navigationOptions();
export default HomeScreen;