import ProductItem from '@/components/ProductItem'
import Search from '@/components/ui/search'
import { getAllProducts, isLive } from '@/constants/aip'
import { useEffect, useState } from 'react'
// import React, { useEffect, useState } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'

const index = () => {
  const [data, setData] = useState([])

  const serverIslive = async () => {
    const response = await isLive();
    console.log(response);
  }
  useEffect(() => {
    serverIslive();
  }, []);



  const [filterData, setFilterData] = useState(data);

  const onChangeText = (text) => {
    const filter = data.filter((item) =>
      item.name.toLocaleLowerCase()
        .includes(text.toLocaleLowerCase())
    )
    setFilterData(filter);
  };

  const getAllProductsFROMD8=async()=>{
    await getAllProducts().then((res)=>{
      setData(res);
      setFilterData(res)
    });
  };

  const renderItem = () => {
    return filterData.map((item, index) => {
      return <View key={index}>
        <ProductItem
          name={item.name}
          price={item.price}
          image={item.Image} />;
      </View>
    });
  };

  useEffect(()=>{
    getAllProductsFROMD8()
  },[])

  

  return (
    <View style={styles.contanier}>
      <Search onChangeText={onChangeText} />
      <ScrollView>
        {renderItem()}
      </ScrollView>
    </View>
  )

}


export default index

const styles = StyleSheet.create({
  contanier: {
    flex: 1,
    backgroundColor: '#edeff7',
    paddingTop: 40,
    paddingBottom: 90
  }
})