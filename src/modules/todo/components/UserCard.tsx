import { View, Text,TouchableOpacity,StyleSheet } from 'react-native'
import React, { useCallback } from 'react'

const UserCard = ({ user, showUser}) => {
    const showUserDetails = useCallback(()=>{
        showUser(user)
    },[showUser,user])
    return (
    <View style={styles.cardContainer}>
      <TouchableOpacity activeOpacity={0.5} onPress={showUserDetails} style={styles.touchable}>
        <View style={styles.userDetails}>
            <Text>Username: {user.username}</Text>
            <Text>Name: {user.name}</Text>
            <Text>Email: {user.email}</Text>
        </View>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    cardContainer:{
        borderRadius: 16,
        borderWidth: 1,
        backgroundColor: "gray",

    },
    touchable:{
        width: '100%',
        padding: 16
    },
    userDetails:{
        gap: 7,
        alignItems: 'flex-start'
    }
})

export default React.memo(UserCard)