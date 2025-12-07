import { styles } from '@/assets/css/main.css';
import { Colors } from '@/constants/theme';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const textColor = Colors[colorScheme ?? 'light'].text;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={[styles.themeText, { color: textColor }]}>
        <Link href="../" style={styles.links}>Go to Intro</Link>
      </Text>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
