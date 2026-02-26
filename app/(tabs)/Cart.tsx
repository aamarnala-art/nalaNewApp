import CartItem from '@/components/CartItem';
import NalaNewApp from '@/store/context';
import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const Cart = () => {
    const context = useContext(NalaNewApp);
    const cart = context.cart;
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        calculateTotalPrice();
    }, [cart])

    const calculateTotalPrice = () => {
        let total = 0;
        cart.forEach(element => {
            console.log("elemnt", element);

            total += parseFloat(element.data.price || 0) * parseFloat(element.count || 0)
        });
        return total.toFixed(2)
        // setTotalPrice(total);
    };

    const renderIitem = () => {

        return cart.map((item1) => {
            const item = item1.data;
            return (
                <CartItem {...item} count={item1.count} />
            );

        });

    };

    return (
        <View style={styles.container}>
            <Text style={styles.cat}>سلة المشتريات</Text>
            <ScrollView >
                {renderIitem()}
            </ScrollView>
            <Text style={styles.total}>Total price: {calculateTotalPrice()}$</Text>
        </View>
    )
}

export default Cart

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffff',
        paddingTop: 50,
        alignItems: "center"
    },
    cat: {
        fontSize: 50,
        textAlign: "center",
        // marginBottom:      ,
    },
    total: {
        fontSize: 30,
        position : 'absolute', 
        bottom: 90 , 
        left:10
    }
})