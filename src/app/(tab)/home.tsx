import {Text, ScrollView, View, Image} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MyInput } from "@/components/MyInput";


export default function Home(){
    return (
    <SafeAreaView>
        <ScrollView >
            <View>
              <Image source={require('@/assets/images/mobile-app.jpg')} style={{ width: 400, height: 400, borderRadius: 10 }} />
              <Text style={{ fontSize: 30, fontWeight: 'bold', padding: 10, justifyContent: 'center', alignItems: 'center' }}>WELCOME TO HOMEPAGE</Text>
            </View>
        </ScrollView>
    </SafeAreaView>
    )
}