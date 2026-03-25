import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";

import { TabBarIcon } from "components";
import { t } from "utils";
import { Colors } from "style";
import { ImagesAssets } from "constant";
import { Ionicons } from "@expo/vector-icons";
import ElderlyCareHome from "screens/ElderlyCareHome";

import ActNavigator from "./BottomTab/ActNavigator";
import BudgetNavigator from "./BottomTab/BudgetNavigator";
import EmissionsNavigator from "./BottomTab/EmissionsNavigator";
import SettingsNavigator from "./BottomTab/SettingsNavigator";
import AddEmissionNavigator from "./BottomTab/AddEmissionNavigator";
import SpeechSummaryScreen from "screens/SpeechSummary/SpeechSummaryScreen";

const BottomTab = createBottomTabNavigator();

const BudgetOptions = {
  tabBarLabel: 'Trial Tasks',
  tabBarIcon: ({ focused }) => (
    <Ionicons name="list" size={24} color={focused ? Colors.AppColorSecondory : Colors.black50} />
  ),
};

const EmissionsOptions = {
  tabBarLabel: 'Study Results',
  tabBarIcon: ({ focused }) => (
    <Ionicons name="stats-chart" size={24} color={focused ? Colors.AppColorSecondory : Colors.black50} />
  ),
};

const ActOptions = {
  tabBarLabel: 'Care Plan',
  tabBarIcon: ({ focused }) => (
    <Ionicons name="calendar" size={24} color={focused ? Colors.AppColorSecondory : Colors.black50} />
  ),
};

const SettingsOptions = {
  tabBarLabel: 'Setting',
  tabBarIcon: ({ focused }) => (
    <Ionicons name="settings" size={24} color={focused ? Colors.AppColorSecondory : Colors.black50} />
  ),
};

const AddEmissionOptions = {
  showLabel: false,
  tabBarLabel: 'My Condition',
  tabBarIcon: ({ focused }) => (
    <Ionicons name="heart" size={24} color={focused ? Colors.AppColorSecondory : Colors.black50} />
  ),
};

const BottomTabNavigator = (): React.ReactElement => {
  const { bottom } = useSafeAreaInsets();
  return (
    <BottomTab.Navigator
      initialRouteName={"Act"}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.black,
        tabBarInactiveTintColor: Colors.black50,
        // tabBarLabel: ({ focused }) => (
        //   <Text style={{ fontWeight: focused ? "bold" : "normal" }}>
        //     {route.name} 1
        //   </Text>
        // ),
        tabBarBadgeStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 2,
          borderTopColor: Colors.primary10,
          paddingBottom: bottom / 2 + 6,
        },
      })}
    >
      {/* name="Act" options={ActOptions} */}

      {/* name="Act" component={ActNavigator} */}
      {/* <BottomTab.Screen name="AssessmentPage" component={AssessmentPage} options={BudgetOptions} /> */}

      <BottomTab.Screen name="Act" component={ActNavigator} options={BudgetOptions} />
      {/* <BottomTab.Screen
        name="ElderlyCareHome"
        options={EmissionsOptions}
        component={ElderlyCareHome}
      /> */}
      <BottomTab.Screen
        name="EmissionsNavigator"
        options={EmissionsOptions}
        component={EmissionsNavigator}
      />

      <BottomTab.Screen
        name="SpeechSummaryScreen"
        options={AddEmissionOptions}
        component={AddEmissionNavigator}
      />
      {/* <BottomTab.Screen
        name="AddEmissionNavigator"
        options={AddEmissionOptions}
        component={AddEmissionNavigator}
      /> */}
      <BottomTab.Screen name="BudgetNavigator" component={BudgetNavigator} options={ActOptions} />
      <BottomTab.Screen
        name="SettingsNavigator"
        options={SettingsOptions}
        component={SettingsNavigator}
      />
    </BottomTab.Navigator>
  );
};

export default BottomTabNavigator;
