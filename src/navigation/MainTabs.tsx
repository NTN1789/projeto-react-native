import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import TicketsListScreen from "../screens/TicketsListScreen";
import NewTicketScreen from "../screens/NewTicketScreen";
import DashboardScreen from "../screens/DashboardScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TicketDetailScreen from "../screens/TicketDetailScreen";

const Tabs = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TicketsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tickets" component={TicketsListScreen} options={{ title: "Tickets" }} />
      <Stack.Screen name="TicketDetail" component={TicketDetailScreen} options={{ title: "Detalhe" }} />
    </Stack.Navigator>
  );
}

export default function MainTabs() {
  return (
    <Tabs.Navigator initialRouteName="Lista">
      <Tabs.Screen name="Lista" component={TicketsStack} />
      <Tabs.Screen name="Novo" component={NewTicketScreen} />
      <Tabs.Screen name="Dashboard" component={DashboardScreen} />
    </Tabs.Navigator>
  );
}