import NalaNewApp from '@/store/context';
import AntDesign from '@expo/vector-icons/AntDesign';
import React, { useContext, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const CartItem = (props: any) => {
    // const data = props.data.
    const { cart, setCart } = useContext(NalaNewApp)
    const [count, setCount] = useState(1)

    const removeItem = () => {
        const filterdCart = cart.filter((item) => item.name === props.name)
        setCart([...filterdCart])
    };

        const onPlusPress = () => {
        //count=count +1 ;
        setCount(count + 1);
        console.log("count:", count);
    };
    const onMinusprees = () => {
        if (count > 0)
            setCount(count - 1);

    };

    return (
        <View style={styles.container}>
            <Image style={styles.imag} source={props.image} />
            <View >
                <Text style={styles.txt} >{props.name}</Text>
                <View style={styles.info}>
                    <Text style={styles.txt} >{props.price +"$" + ' X ' + props.count} = {(props.price * props.count).toFixed(2)}$</Text>
                    <Text style={styles.txt} >{}</Text>
                </View>
            </View>
                            <View style={styles.ok}>
                                <Text style={styles.c} onPress={onPlusPress}>+</Text>
                                <Text style={styles.c}>{count}</Text>
                                <Text style={styles.c} onPress={onMinusprees}>-</Text>
                            </View>
            <TouchableOpacity>
                <AntDesign name="delete" size={24} color="black" onPress={removeItem} />
            </TouchableOpacity>


        </View>

    )
}

export default CartItem

const styles = StyleSheet.create({
    container: {
        // borderWidth:1 , 
        width: '96%',
        height: 80,
        backgroundColor: 'lightgray',
        borderRadius: 20,
        elevation: 5,
        alignSelf: "center",
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20
    },
    txt: {
        fontSize: 20,
        color: "black",
    },
    imag: {
        width: 80,
        height: 80,
        resizeMode: 'contain'
    },
    info: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
        ok: {
        flexDirection: "row"
    },
    c: {
        fontSize: 20,
        margin: 10
    },

})