// import { AppDarkTheme } from '@/geo_app/theme/AppDarkTheme';
// import { useColorScheme } from '@/hooks/use-color-scheme.web';
import { AppDefaultTheme } from '@/geo_app/theme/AppDefaultTheme';
import { ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import "./auth.css";


export default function AuthLayout() {
    // const colorScheme = useColorScheme();
    return (
        <ThemeProvider value={AppDefaultTheme}>
            <Stack>
                <Stack.Screen name="welcome" options={{ headerShown: false }} />
                <Stack.Screen name="sign-up" options={{ headerShown: false }} />
                <Stack.Screen name="sign-in" options={{ headerShown: false }} />
            </Stack>
        </ThemeProvider>
    );
}
