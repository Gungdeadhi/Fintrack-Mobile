import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';

import DashboardScreen from '../features/dashboard/screens/DashboardScreen';
import TransactionListScreen from '../features/transaction/screens/TransactionListScreen';
import BudgetScreen from '../features/budget/screens/BudgetScreen';
import ProfileScreen from '../features/profile/screens/ProfileScreen';

import { colorTabBar } from '../constants/colors';

const Tab = createBottomTabNavigator();

// Tambah atau ubah menu tab bar cukup di sini.
// active: ikon saat tab dipilih, inactive: ikon saat tab tidak dipilih.
const TABS = [
  {
    name: 'Home',
    label: 'Beranda',
    component: DashboardScreen,
    active: { Icon: MaterialIcons, name: 'home-filled' },
    inactive: { Icon: MaterialCommunityIcons, name: 'home-variant-outline' },
  },
  {
    name: 'Transactions',
    label: 'Transaksi',
    component: TransactionListScreen,
    active: { Icon: MaterialIcons, name: 'receipt-long' },
    inactive: { Icon: MaterialCommunityIcons, name: 'receipt-text-outline' },
  },
  {
    name: 'Budget',
    label: 'Anggaran',
    component: BudgetScreen,
    active: { Icon: MaterialIcons, name: 'pie-chart' },
    inactive: { Icon: MaterialIcons, name: 'pie-chart-outline' },
  },
  {
    name: 'Profile',
    label: 'Profil',
    component: ProfileScreen,
    active: { Icon: MaterialIcons, name: 'person' },
    inactive: { Icon: MaterialIcons, name: 'person-outline' },
  },
];

export default function MainNavigator() {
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
      {TABS.map(({ name, label, component, active, inactive }) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            tabBarLabel: label,
            tabBarIcon: ({ color, focused }) => {
              const { Icon, name: iconName } = focused ? active : inactive;
              return <Icon name={iconName} size={22} color={color} />;
            },
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
