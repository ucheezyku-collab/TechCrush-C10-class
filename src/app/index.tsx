


import { myStyles } from '@/styles/main';
import { Image, ScrollView, Text, View, Alert, TextInput, KeyboardAvoidingView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from "@/components/Card";
import { MyButton } from '@/components/MyButton';
import { MyInput } from '@/components/MyInput';
import {useRouter} from 'expo-router'


export default function HomeScreen() {


  const router = useRouter();

  const handleCard =()=>{
    Alert.alert('card pressed')
  };
 
  

  const handleLogin = () => {
    router.push('/login');
  };

  const handleLogOut =()=> {
    Alert.alert('Do you confirm logout')
  };

  return (

  <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}> 
    <SafeAreaView>
      <ScrollView>
        <Card>
          <Text style={myStyles.text}>WELCOME TO TECHCRUSH-COHRORT10</Text>
        </Card>
        <Card onPress={handleCard}>
          <Text style={myStyles.text}>Welcome</Text>
        </Card>
        <MyButton title='Login' onPress={handleLogin}/>
        <MyButton title='Logout'/>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            alignItems: "center",
            gap: 30,
            paddingHorizontal: 5,
          }}>
          <Image
            source={require("@/assets/images/techc.jpg")}
            style={myStyles.imag}
          />
          <Image
            source={require("@/assets/images/images.jpg")}
            style={myStyles.imag}
          />
          <Image
            source={require("@/assets/images/images2.jpg")}
            style={myStyles.imag}
          />
          <Image
            source={{ uri: "https://hips.hearstapps.com/hmg-prod/images/delish-202104-birriatacos-058-1665345202.jpg?crop=0.9979591836734694xw:1xh;center,top" }}
            style={myStyles.imag}
          />
          </ScrollView>
          </View>
          <View>
            <MyInput title='First Name' placeholder='Enter Name' />
          </View>
          <View>
            <MyInput title='Last Name' placeholder='Enter Last Name'/>
          </View>
          <View>
            <MyInput title='Password' placeholder='Enter Pin'/>
          </View>
      </ScrollView>
    </SafeAreaView>
  </KeyboardAvoidingView>

  );
}

