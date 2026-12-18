import { Keyboard, Text, TextInput, View } from "react-native"



interface MyInputProps {
    title: string,
    placeholder?: string;
    value?: string;
    onChangeText?:(text:string) => void;

}


export const MyInput = ({ title, placeholder, value, onChangeText }: MyInputProps) => {
    return (
    <View style={{ margin: 1, padding: 1, borderColor: 'green', marginTop: 1 }}>
        <Text> {title}</Text>
        <TextInput 
         onChangeText={onChangeText}
         value={value}
        placeholder={placeholder} placeholderTextColor='white' style={{backgroundColor: 'white', marginHorizontal: 35, margin:10,marginTop:2,borderBlockColor: '#b21111', padding: 15, borderWidth: 2, height: 50, borderRadius: 40, alignItems: 'center', justifyContent: 'center', width: '80%'}} />
    </View>

    )
}

