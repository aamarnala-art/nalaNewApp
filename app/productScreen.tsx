import NalaNewApp from '@/store/context'
import { useLocalSearchParams } from 'expo-router'
import React, { useContext, useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const productScreen = () => {
    const params = useLocalSearchParams()
    const data = JSON.parse(params.data)
    const context = useContext(NalaNewApp);
    const [count, setCount] = useState(1)

    const onBuypress = () => {
        const order_cart = context.cart
            .find((item) =>
                item.data.name == data.name);

        if (order_cart) {
            order_cart.count += count;
            context.setCart([...context.cart]);
            return;
        }
        const order = {
            data,
            count,
        };
        const cartCopy = context.cart;
        cartCopy.push(order);
        context.setCart([...cartCopy]);
    };

    //var count=l;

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
            <View style={{flex:1}}>
                <Image source={data.image} style={styles.image} />

                <Text style={styles.lok}>{data.name}</Text>
                <Text style={styles.price}>{data.price}$</Text>

                <View style={styles.ok}>
                    <Text style={styles.c} onPress={onPlusPress}>+</Text>
                    <Text style={styles.c}>{count}</Text>
                    <Text style={styles.c} onPress={onMinusprees}>-</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.buy} onPress={onBuypress}>
                <Text >اضف الى عربة التسوق 🛒</Text>
            </TouchableOpacity>

        </View>
    )
}

export default productScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white" , 
        justifyContent:"space-between"
    },
    image: {
        width: "100%",
        height: "80%",
        resizeMode:'contain'
    },
    ok: {
        flexDirection: "row"
    },
    c: {
        fontSize: 20,
        margin: 10
    },
    lok: {
        fontSize: 20,
        fontWeight: "500",


    },
    buy: {
        borderWidth: 1,
        width: "80%",
        height: 40,
        borderRadius: 50,
        alignItems: "center",
        alignSelf: "center",
        justifyContent:"center",
        marginBottom:15,
    },
    price: {
        marginLeft: 10,
    }
})
