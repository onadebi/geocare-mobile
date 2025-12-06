import { styles } from '@/assets/css/main.css';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.themeText}>
        <Link href="../" style={styles.links}>Go to Intro</Link>
        </Text>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
