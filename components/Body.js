/*
* File: Body.js
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft II-N
* Date: 2026-03-11
* Github: https://github.com/eros12345/
* Licenc: MIT
*/


import { StyleSheet, Text, View } from "react-native"
import CustomButton from "./CustomButton"
import Input from "./Input"
import { useState } from "react"
import { calcRadius } from "../calculations/rhombus"


function Body() {
    const [side, setSide] = useState()
    const [angle, setAngle] = useState()
    const [radius, setRadius] = useState()

    function startCalculation() {
        console.log('műkszik...')
        console.log(side, angle)
        const radius = calcRadius(side, angle)
        console.log("Sugár: ", radius)
        setRadius(radius.toFixed(2))
    }
    return(
        <View style={styles.container}>

            <Input
                label="Oldal"
                onChangeText={side => setSide(side)}
            />

            <Input
                label="Alfa"
                onChangeText={angle => setAngle(angle)}
            />

            <CustomButton 
                title="Számít"
                onPress={() => startCalculation()}
            />

            <Input
                label="Sugár"
                value={radius}
            />

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: 'khaki',
    },    
})

export default Body