import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const User = (props) => {
    const {user} = props.route.params 
  return (
    <View style={styles.container}>
      <Text>Username: {user.username}</Text>
      <Text>Name: {user.name}</Text>
      <Text>Email: {user.email}</Text>
      <Text>Phone: {user.phone}</Text>
      <Text>Address: City-{user.address.city} Suite-{user.address.suite}</Text>
      <Text>Website: {user.website}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "cyan",
        gap: 7
    }
})

export default User