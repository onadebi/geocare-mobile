import { onboarding } from "@/constants";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";

const WelcomeOnboarding = () => {
    const swiperRef = useRef<Swiper>(null);
    const [slideIndex, setSlideIndex] = useState(0);

    return (
        <SafeAreaView style={[styles.onboarding_container]} id="welcome-nav">
            <TouchableOpacity onPress={() => {
                router.replace("/(auth)/sign-up")
            }} style={styles.skip}>
                <Text style={[styles.skip_text]}>Skip</Text>
            </TouchableOpacity>
            <Swiper
                ref={swiperRef}
                loop={false}
                dot={<View style={{ width: 32, backgroundColor: '#b097f4ff', height: 5, borderRadius: 2, marginRight: 4, marginLeft: 4 }} />}
                activeDot={<View style={{ width: 32, backgroundColor: '#0b345cff', height: 5, borderRadius: 2, marginRight: 4, marginLeft: 4 }} />}
                onIndexChanged={(i) => setSlideIndex(i)}
            >
                {
                    onboarding.map((view, index) => (
                        <View style={styles.slide} key={index}>
                            <Image source={view.image} style={{ width: '100%', height: 300, resizeMode: 'contain', marginBottom: 20 }} />
                            <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%', marginTop: 10 }}>
                                <Text style={styles.slideTitle}>{view.title}</Text>
                            </View>
                            <Text style={styles.slideSubtitle}>{view.description}</Text>
                        </View>
                    ))
                }
            </Swiper>
        </SafeAreaView>
    )
}

export default WelcomeOnboarding;

const styles = StyleSheet.create({
    onboarding_container: {
        display: 'flex',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
    },
    skip: {
        width: "100%",
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: "flex-end",
        padding: 5,
    },
    skip_text: {
        color: '#000',
        fontSize: 16,
        fontWeight: 'bold',

    }
    ,
    slide: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 5,
    },
    slideTitle: {
        fontSize: 26,
        fontWeight: '700',
        color: '#111',
        marginBottom: 10,
        textAlign: 'center'
    },
    slideSubtitle: {
        fontSize: 16,
        color: '#858585',
        fontWeight: '500',
        textAlign: 'center'
    }
});