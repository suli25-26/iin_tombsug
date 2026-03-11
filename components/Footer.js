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
