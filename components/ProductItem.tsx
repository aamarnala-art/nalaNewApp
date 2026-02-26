import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


const router = useRouter()


const ProductItem = (props) => {

    const [isFavorate, setIsFavorate] = useState(false);
    const onItempress = () => {
        const str = JSON.stringify(props);
        router.push({
            pathname: "/productScreen",
            params: { data: str }
        })

    }

    const onLikePress = () => {
        setIsFavorate(!isFavorate);
    }


    return (
        <TouchableOpacity onPress={onItempress}>

            <View style={styles.card}>
                <Image source={props.image} style={styles.image} />
                <View style={styles.Rn}>
                    <Text style={styles.hh}>{props.name}</Text>
                    <Text style={styles.sh}>{props.price}</Text>
                </View>



            
                {isFavorate ?
                    <MaterialIcons name="favorite" size={24} color="black" onPress={onLikePress} />
                    : <MaterialIcons name="favorite-border" size={24} color="black" onPress={onLikePress}/>
                }
           
            </View>
        </TouchableOpacity>
    )
}

export default ProductItem

const styles = StyleSheet.create({
    Rn: {


    },
    card: {
        width: "90%",
        height: 300,
        backgroundColor: 'white',
        elevation: 5,
        borderRadius: 20,
        marginVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'center'
    },
    hh: {
        textAlign: 'center'

    },
    image: {
        width: "60%",
        height: "100%",
        resizeMode: "contain",
        borderRadius: 20,
    }
})
