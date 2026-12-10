

import { myStyles } from "@/styles/main";
import React,{} from "react"
import { Pressable} from "react-native"

interface CardProps {
    children:React.ReactNode,
    onPress?: () => void,
    // title: string
}

export const Card : React.FC<CardProps> = ({children, onPress}) => {

    return (
        <Pressable onPress={onPress} style={myStyles.card}> 
         {children}
        </Pressable>
    );
};