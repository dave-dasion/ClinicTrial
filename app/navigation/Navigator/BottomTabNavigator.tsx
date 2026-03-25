import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";

import { Colors } from "style";
import { TabBarIcon } from "components";

import ActNavigator from "./BottomTab/ActNavigator";
import BudgetNavigator from "./BottomTab/BudgetNavigator";
import EmissionsNavigator from "./BottomTab/EmissionsNavigator";
import SettingsNavigator from "./BottomTab/SettingsNavigator";
import AddEmissionNavigator from "./BottomTab/AddEmissionNavigator";

const BottomTab = createBottomTabNavigator();

/* ================= UPDATED TAB OPTIONS ================= */

const BudgetOptions = {
  tabBarLabel: "Assessment",
  tabBarIcon: ({ focused }: any) => (
    <MaterialCommunityIcons
      name="clipboard-text-outline"
      size={26}
      color={focused ? Colors.AppColorSecondory : Colors.black50}
    />
  ),
};

const EmissionsOptions = {
  tabBarLabel: "Screening",
  tabBarIcon: ({ focused }: any) => (
    <MaterialCommunityIcons
      name="brain"
      size={26}
      color={focused ? Colors.AppColorSecondory : Colors.black50}
    />
  ),
};

const AddEmissionOptions = {
  showLabel: false,
  tabBarLabel: "Therapy",
  tabBarIcon: ({ focused }: any) => (
    <FontAwesome5
      name="hand-holding-heart"
      size={22}
      color={focused ? Colors.AppColorSecondory : Colors.black50}
    />
  ),
};

const ActOptions = {
  tabBarLabel: "Care Plan",
  tabBarIcon: ({ focused }: any) => (
    <MaterialCommunityIcons
      name="heart-circle-outline"
      size={26}
      color={focused ? Colors.AppColorSecondory : Colors.black50}
    />
  ),
};

const SettingsOptions = {
  tabBarLabel: "Settings",
  tabBarIcon: ({ focused }: any) => (
    <Ionicons
      name="settings-outline"
      size={26}
      color={focused ? Colors.AppColorSecondory : Colors.black50}
    />
  ),
};

/* ================= NAVIGATOR ================= */

const BottomTabNavigator = (): React.ReactElement => {
  const { bottom } = useSafeAreaInsets();

  return (
    <BottomTab.Navigator
      initialRouteName={"Act"}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.black,
        tabBarInactiveTintColor: Colors.black50,
        tabBarBadgeStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 2,
          borderTopColor: Colors.primary10,
          paddingBottom: bottom / 2 + 6,
        },
      }}
    >
      <BottomTab.Screen
        name="Act"
        component={ActNavigator}
        options={BudgetOptions}
      />

      <BottomTab.Screen
        name="EmissionsNavigator"
        component={EmissionsNavigator}
        options={EmissionsOptions}
      />

      <BottomTab.Screen
        name="SpeechSummaryScreen"
        component={AddEmissionNavigator}
        options={AddEmissionOptions}
      />

      <BottomTab.Screen
        name="BudgetNavigator"
        component={BudgetNavigator}
        options={ActOptions}
      />

      <BottomTab.Screen
        name="SettingsNavigator"
        component={SettingsNavigator}
        options={SettingsOptions}
      />
    </BottomTab.Navigator>
  );
};

export default BottomTabNavigator;