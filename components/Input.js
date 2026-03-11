/*
* File: Input.js
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft II-N
* Date: 2026-03-11
* Github: https://github.com/eros12345/
* Licenc: MIT
*/

import { StyleSheet, Text, TextInput, View } from "react-native"

function Input({label, value, onChangeText}) {
    return(
        <View style={styles.container}>
            <Text style={styles.text}>{label}</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        
    },
    input: {
        backgroundColor: 'white',
        borderColor: 'navy',
        borderWidth: 1,
        fontSize:24,
        margin: 15,
        borderRadius: 5,
    },
    text: {
        fontSize: 24,
        textAlign: 'center',
    },
})

export default Input
