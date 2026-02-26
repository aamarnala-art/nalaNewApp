import React from 'react';
import { StyleSheet, TextInput } from 'react-native';

const Search = (props) => {


    return (
        // <View style={styles.ry}>
        <TextInput
            placeholder="Search"
            placeholderTextColor={'gray'}
            style={styles.ry}
            onChangeText={(text) => props.onChangeText(text)}
        />
        // </View>
    )
}

export default Search

const styles = StyleSheet.create({
    ry: {
        borderWidth: 1,
        width: 400,
        borderRadius: 50,
        height: 35,
        alignSelf: 'center',
        paddingRight: 10,
    },
    ty: {
        alignSelf: 'flex-end'
    }

})