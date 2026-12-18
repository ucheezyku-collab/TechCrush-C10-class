import { MyInput } from "@/components/MyInput"
import { View, ScrollView, Text} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useRouter } from "expo-router";
import { MyButton } from "@/components/MyButton";
import { useState } from "react";
import {useUser} from "@/store/userStore"


export default function LogIn(){

    //const firstname =useUser((state)=> state.firstname)


   // const [firstname, setFirstName]=useState('');
   // const [lastname, setLastName]=useState('');
   //const [password, setPassword]=useState('');


    const {firstname,lastname,email, updateFirstName, updateLastName, updateEmail}= useUser((state)=> state);



    const router = useRouter();

    const handleLogin = () => {
        router.push('/(tab)/home');
    };
    return (
        
    <SafeAreaView>
        <ScrollView>
            <View>
                
                <MyInput value={firstname}
                         onChangeText={(text:string) => updateFirstName(text)}title='First Name' placeholder="Enter Name"/>

                <MyInput value={lastname}
                         onChangeText={(text:string) => updateLastName(text)}title='Last Name' placeholder="Enter Name"/>

                <MyInput value={email}
                         onChangeText={(text:string) => updateEmail(text)}
                         title='Email' placeholder="Enter Password"/>

                <MyButton title='Login' onPress={handleLogin} />

                <Text style={{fontSize:30}} > First Name: {firstname}</Text>
                <Text style={{fontSize:30}} > Last Name:{lastname}</Text>
                <Text style={{fontSize:30}} > Email: {email}</Text>
            </View>
        </ScrollView>
    </SafeAreaView>
    );
}