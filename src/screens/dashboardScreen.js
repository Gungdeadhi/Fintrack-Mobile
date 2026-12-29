
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import colors from '../constants/colors';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.userName}>Welcome to FinTrack!</Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>U</Text>
          </View>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance</Text>

          <Text style={styles.balanceAmount}>
            Rp 12.500.000
          </Text>

          <View style={styles.balanceFooter}>
            <Text style={styles.balanceFooterText}>
              Your available balance
            </Text>
            <Text style={styles.balanceFooterText}>
              IDR
            </Text>
          </View>
        </View>

        {/* Income & Expense */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Income</Text>
            <Text style={styles.incomeAmount}>+ Rp 8.500.000</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Expense</Text>
            <Text style={styles.expenseAmount}>- Rp 3.200.000</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionItem}>
            <Text style={styles.actionIcon}>＋</Text>
            <Text style={styles.actionText}>Add Income</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <Text style={styles.actionIcon}>－</Text>
            <Text style={styles.actionText}>Add Expense</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <Text style={styles.actionIcon}>↗</Text>
            <Text style={styles.actionText}>Transfer</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Transactions */}
        <View style={styles.transactionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>

        <View style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionEmoji}>🍔</Text>
          </View>

          <View style={styles.transactionInfo}>
            <Text style={styles.transactionName}>Food & Beverage</Text>
            <Text style={styles.transactionDate}>Today, 12:30 PM</Text>
          </View>

          <Text style={styles.transactionExpense}>- Rp 75.000</Text>
        </View>

        <View style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionEmoji}>💰</Text>
          </View>

          <View style={styles.transactionInfo}>
            <Text style={styles.transactionName}>Monthly Salary</Text>
            <Text style={styles.transactionDate}>Today, 09:00 AM</Text>
          </View>

          <Text style={styles.transactionIncome}>+ Rp 8.500.000</Text>
        </View>

        <View style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionEmoji}>🚗</Text>
          </View>

          <View style={styles.transactionInfo}>
            <Text style={styles.transactionName}>Transportation</Text>
            <Text style={styles.transactionDate}>Yesterday</Text>
          </View>

          <Text style={styles.transactionExpense}>- Rp 50.000</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 24,
    paddingTop: 55,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  greeting: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  userName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: 4,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  balanceCard: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
  },
  balanceLabel: {
    color: '#CBD5E1',
    fontSize: 14,
  },
  balanceAmount: {
    color: colors.white,
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 12,
  },
  balanceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  balanceFooterText: {
    color: '#CBD5E1',
    fontSize: 12,
  },
  summaryContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
  },
  summaryLabel: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  incomeAmount: {
    color: colors.success,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
  },
  expenseAmount: {
    color: colors.danger,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  actionItem: {
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#DBEAFE',
    color: colors.secondary,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 26,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  actionText: {
    fontSize: 12,
    color: colors.textPrimary,
    marginTop: 8,
    fontWeight: '600',
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 16,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
  },
  transactionIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionEmoji: {
    fontSize: 20,
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 12,
  },
  transactionName: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  transactionDate: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
  transactionExpense: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: 'bold',
  },
  transactionIncome: {
    color: colors.success,
    fontSize: 13,
    fontWeight: 'bold',
  },
});
