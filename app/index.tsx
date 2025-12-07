import { styles } from '@/assets/css/main.css';
import { ConfigurationService } from '@/geo_app/services/configurationService';
import { Image } from 'expo-image';
import { Redirect, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {

  const [timingRedirect, setTimingRedirect] = useState(0);

  useEffect(() => {
    console.log('HomeScreen mounted');
    if (timingRedirect <= 5) {
      setTimeout(() => {
        setTimingRedirect(timingRedirect + 1);
      }, 1000);
      console.log('Redirecting...', timingRedirect);
    }
  }, [timingRedirect]);

  if (timingRedirect >= 5) {
    return <Redirect href="/(auth)/welcome" />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#fff', gap: 10 }]}>
      <Image source={require('@/assets/images/logo.png')} style={{ width: "60%", height: "60%", minHeight: 450, minWidth: 350 }} />
      <NavPressable />
      {/* <StatusBar style="auto" /> */}
    </SafeAreaView>
  );
}

function NavPressable() {
  const router = useRouter();
  const appName = new ConfigurationService().getAppDetails().name;

  return (
    <Pressable
      onPress={() => router.push('/explore')}
      style={({ pressed }) => [
        // allow consumer styles from imported `styles.links` and add pressed state
        (styles as any).links,
        pressed && localStyles.pressed,
      ]}
    >
      <Text style={[styles.themeText, { fontWeight: 'bold' }]}>{appName}</Text>
    </Pressable>
  );
}

const localStyles = StyleSheet.create({
  pressed: {
    backgroundColor: '#ececec',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
});
