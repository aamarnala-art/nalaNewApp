import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import NalaNewApp from './context';

const provider = (props) => {
  const [cart, setCart] = useState([]);
  const value = {
    cart,
    setCart,
  };
  return (
    <NalaNewApp.Provider value={value}>
      {props.children}
    </NalaNewApp.Provider>
  )
}

export default provider

const styles = StyleSheet.create({})