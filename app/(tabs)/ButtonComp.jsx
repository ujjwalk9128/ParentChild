import { TouchableOpacity, Text, StyleSheet } from 'react-native'
import React from 'react'

const ButtonComp = ({ title, onpress, style, textStyle }) => {
    return (
        <TouchableOpacity style={[styles.button, style]}
            onpress={onpress}
        >
            <Text style={[styles.buttonText, textStyle]}>{title}</Text>


        </TouchableOpacity>

    )
}

export default ButtonComp
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 20,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
    },
    loginTitle: {
        fontSize: 24,
        color: 'black',
        fontWeight: 'bold',
        textAlign: 'center',
        paddingBottom: 20
    },
    input: {
        width: '100%',
        height: 60,
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 18,
        marginBottom: 20
    },
    button: {
        backgroundColor: 'red',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 15,
        borderColor: 'black',
        marginTop: 6,
        borderWidth: 3,
        alignItems: 'center',
        marginLeft: 40,
        marginRight: 45,
        marginBottom:2
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        textAlign: 'center'
    }




});