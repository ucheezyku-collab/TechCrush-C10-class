import { MyInput } from "@/components/MyInput"
import { View, ScrollView} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useRouter } from "expo-router";
import { MyButton } from "@/components/MyButton";

export default function LogIn(){
    const router = useRouter();

    const handleLogin = () => {
        router.push('/(tab)/home');
    };
    return (
    <SafeAreaView>
        <ScrollView>
            <View>
                <MyInput title='First Name' placeholder="Enter Name"/>
                <MyInput title='Last Name'/>
                <MyInput title='Password'/>
                <MyButton title='Login' onPress={handleLogin}/>
            </View>
        </ScrollView>
    </SafeAreaView>
    );
}