
import {View, Text,Image, ScrollView} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {MyInput} from '@/components/MyInput';

export default function Settings(){
    return (
        <SafeAreaView>
            <ScrollView>
                <View>
                    <Image source={require('@/assets/images/settings.png')} style={{ width: 390, height: 300 }} />
                    <MyInput title='ACCOUNT & PROFILE' placeholder='Sign-in details,info, password recovery'/>
                    <MyInput title='Preferences & Appearance: ' placeholder='Theme (light/dark mode), language, units, layout, and general app behavior.'/>
                    <MyInput title='Notifications:' placeholder='Push alerts, email updates, sounds, and per-activity toggles'/>
                    <MyInput title='Privacy & Security:' placeholder='Permissions (camera, microphone, location), ad or tracking controls, and data-sharing choices'/>
                    <MyInput title='Subscription & Billing: ' placeholder='Plan status, renewals, payment methods, or restoring purchases'/>
                    <MyInput title='Data Storage' placeholder=' Cache management, downloads, export/import, or sync controls.
'/>
                    <MyInput title='First Name' placeholder='Support & Legal'/>
                    <Text style={{ fontSize: 30, fontWeight: 'bold',padding: 10,justifyContent: 'center', alignItems: 'center' }}>WELCOME TO SETTINGS PAGE</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}