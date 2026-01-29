import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';

import BeautifulHomeScreen from '../screens/BeautifulHomeScreen';
import BeautifulChecklistScreen from '../screens/BeautifulChecklistScreen';
import BeautifulSmartAssist from '../screens/BeautifulSmartAssist';
import BeautifulSafetyScreen from '../screens/BeautifulSafetyScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Checklist') {
            iconName = focused ? 'checkmark-circle' : 'checkmark-circle-outline';
          } else if (route.name === 'SmartAssist') {
            iconName = focused ? 'bulb' : 'bulb-outline';
          } else if (route.name === 'Safety') {
            iconName = focused ? 'shield-checkmark' : 'shield-checkmark-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.light,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: SIZES.small,
          fontWeight: '600',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={BeautifulHomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen 
        name="Checklist" 
        component={BeautifulChecklistScreen}
        options={{
          tabBarLabel: 'Checklist',
        }}
      />
      <Tab.Screen 
        name="SmartAssist" 
        component={BeautifulSmartAssist}
        options={{
          tabBarLabel: 'Smart Assist',
        }}
      />
      <Tab.Screen 
        name="Safety" 
        component={BeautifulSafetyScreen}
        options={{
          tabBarLabel: 'Safety & Etika',
        }}
      />
    </Tab.Navigator>
  );
}