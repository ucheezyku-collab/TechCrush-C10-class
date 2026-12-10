
import {View, Text,  ScrollView,Image} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {MyInput} from '@/components/MyInput';

export default function Profile(){
    return (
        <SafeAreaView>
            <ScrollView>
                <View>
                    <Image source={require('@/assets/images/profile.jpg')} style={{ width: 390, height: 300 }} />
                    <MyInput title='First Name' placeholder='Enter name'/>
                    <MyInput title='Last Name' placeholder='Enter name'/>
                    <MyInput title='Age' placeholder='DOB'/>
                    <MyInput title='Address' placeholder='Home Address'/>
                    <MyInput title='State' placeholder='State of Origin'/>
                    <Text style={{ fontSize: 30, fontWeight: 'bold',padding: 10,justifyContent: 'center', alignItems: 'center' }}>WELCOME TO PROFILE PAGE</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}