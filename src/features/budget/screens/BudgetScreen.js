import { useRef, useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFonts } from 'expo-font';
import { Lexend_600SemiBold } from '@expo-google-fonts/lexend/600SemiBold';
import { Lexend_700Bold } from '@expo-google-fonts/lexend/700Bold';
import { Nunito_500Medium } from '@expo-google-fonts/nunito/500Medium';
import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { RobotoMono_500Medium } from '@expo-google-fonts/roboto-mono/500Medium';
import { RobotoMono_600SemiBold } from '@expo-google-fonts/roboto-mono/600SemiBold';

import BudgetCategoryCard from '../components/BudgetCategoryCard';
import BudgetForm from '../components/BudgetForm';
import BudgetSummaryCard from '../components/BudgetSummaryCard';
import Header from '../../../components/layout/Header';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import { colorBudget } from '../../../constants/colors';

// Data contoh. Ganti dengan data asli dari API atau penyimpanan lokal.
const DATA = {
  user: { name: 'Raka', avatar: null },
  period: 'Desember 2026',
  hasNotification: true,
  categories: [
    { id: 'food', name: 'Makanan & Minuman', icon: 'silverware-fork-knife', spent: 1120000, limit: 1500000 },
    { id: 'shopping', name: 'Belanja Harian', icon: 'shopping-outline', spent: 1056000, limit: 1200000 },
    { id: 'transport', name: 'Transportasi', icon: 'car-outline', spent: 524000, limit: 1000000 },
    { id: 'bills', name: 'Tagihan & Utilitas', icon: 'lightning-bolt-outline', spent: 480000, limit: 800000 },
    { id: 'entertainment', name: 'Hiburan & Langganan', icon: 'movie-outline', spent: 240000, limit: 500000 },
  ],
};

const sum = (items, field) => items.reduce((total, item) => total + item[field], 0);

export default function BudgetScreen() {
  const scrollRef = useRef(null);
  const formY = useRef(0);
  const [categories, setCategories] = useState(DATA.categories);
  const [categoryId, setCategoryId] = useState(DATA.categories[0].id);
  const [limit, setLimit] = useState(DATA.categories[0].limit);
  const [reminder, setReminder] = useState(true);
  const [saved, setSaved] = useState(false);
  const [fontsLoaded, fontError] = useFonts({
    Lexend_600SemiBold,
    Lexend_700Bold,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
    RobotoMono_500Medium,
    RobotoMono_600SemiBold,
  });

  const category = categories.find((item) => item.id === categoryId);

  const selectCategory = (id) => {
    setCategoryId(id);
    setLimit(categories.find((item) => item.id === id).limit);
    setSaved(false);
  };

  const editCategory = (id) => {
    selectCategory(id);
    scrollRef.current?.scrollTo({ y: formY.current, animated: true });
  };

  const changeLimit = (value) => {
    setLimit(value);
    setSaved(false);
  };

  const changeReminder = (value) => {
    setReminder(value);
    setSaved(false);
  };

  const saveBudget = () => {
    // TODO: simpan juga ke backend. Sekarang hanya tersimpan selama aplikasi terbuka.
    setCategories((items) =>
      items.map((item) => (item.id === categoryId ? { ...item, limit } : item))
    );
    setSaved(true);
    Keyboard.dismiss();
  };

  // Jika font gagal dimuat, tetap lanjut memakai font sistem.
  if (!fontsLoaded && !fontError) {
    return <View style={styles.screen} />;
  }

  return (
    <ScreenContainer backgroundColor={colorBudget.background}>
      <Header
        user={DATA.user}
        subtitle={DATA.period}
        title="Anggaran"
        hasNotification={DATA.hasNotification}
      />

      <ScrollView
        ref={scrollRef}
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <BudgetSummaryCard spent={sum(categories, 'spent')} limit={sum(categories, 'limit')} />

        <View onLayout={(event) => { formY.current = event.nativeEvent.layout.y; }}>
          <BudgetForm
            categories={categories}
            category={category}
            onChangeCategory={selectCategory}
            limit={limit}
            onChangeLimit={changeLimit}
            reminder={reminder}
            onChangeReminder={changeReminder}
            saved={saved}
            onSave={saveBudget}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Batas per Kategori</Text>
          <Text style={styles.sectionHint}>Ketuk Ubah untuk edit</Text>
        </View>

        <View style={styles.list}>
          {categories.map((item) => (
            <BudgetCategoryCard
              key={item.id}
              category={item}
              onPressEdit={() => editCategory(item.id)}
            />
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colorBudget.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
    color: colorBudget.text,
  },
  sectionHint: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.textSecondary,
  },
  list: {
    gap: 8,
  },
});
