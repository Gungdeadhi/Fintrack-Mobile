import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

import SplashScreen from '../screens/splashScreen';
import LoginScreen from '../screens/loginScreen';
import DashboardScreen from '../screens/dashboardScreen';
import TransactionScreen from '../screens/transactionScreen';
import BudgetScreen from '../screens/budgetScreen';
import ProfileScreen from '../screens/profileScreen';

import { colorTabBar } from '../constants/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TABS = [
  { name: 'Home', label: 'Beranda', icon: 'home-filled', component: DashboardScreen },
  { name: 'Transactions', label: 'Transaksi', icon: 'receipt-long', component: TransactionScreen },
  { name: 'Budget', label: 'Anggaran', icon: 'pie-chart-outline', component: BudgetScreen },
  { name: 'Profile', label: 'Profil', icon: 'person-outline', component: ProfileScreen },
];

function MainTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colorTabBar.active,
        tabBarInactiveTintColor: colorTabBar.inactive,
        tabBarStyle: {
          height: 62 + insets.bottom,
          paddingBottom: insets.bottom + 4,
          backgroundColor: colorTabBar.background,
          borderTopColor: colorTabBar.border,
        },
        tabBarLabelStyle: {
          fontFamily: 'Nunito_500Medium', // sudah dimuat di splash screen
          fontSize: 12,
        },
      }}
    >
      {TABS.map(({ name, label, icon, component }) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            tabBarLabel: label,
            tabBarIcon: ({ color }) => <MaterialIcons name={icon} size={22} color={color} />,
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Splash">
          {({ navigation }) => (
            // replace: tombol back di Login tidak kembali ke splash
            <SplashScreen onFinish={() => navigation.replace('Login')} />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
