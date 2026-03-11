/*
* File: Footer.js
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft II-N
* Date: 2026-03-11
* Github: https://github.com/eros12345/
* Licenc: MIT
*/

import { StyleSheet, Text, View } from "react-native"

function Footer() {
    return(
        <View style={styles.container}>
            <Text style={styles.text}>Erős István, II-N, 2026-03-10</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    text: {
        fontSize: 24,
    },
})

export default Footer
