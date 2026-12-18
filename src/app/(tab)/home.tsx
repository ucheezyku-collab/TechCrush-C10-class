import {Text, ScrollView, View, Image} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MyInput } from "@/components/MyInput";
import {useUser} from "@/store/userStore"

export default function Home(){
        const {firstname,lastname, email}= useUser((state)=> state);

    return (
    <SafeAreaView>
        <ScrollView >
            <View>
              <Image source={require('@/assets/images/mobile-app.jpg')} style={{ width: 400, height: 400, borderRadius: 10 }} />
              <Text style={{ fontSize: 25, fontWeight: 'bold', padding: 10, justifyContent: 'center', alignItems: 'center' }}>WELCOME TO HOMEPAGE : {firstname}</Text>
              <Text style={{ fontSize: 25, fontWeight: 'bold', padding: 10, justifyContent: 'center', alignItems: 'center' }}>Your Email is:  {email} </Text>
            </View>
        </ScrollView>
    </SafeAreaView>
    )
}