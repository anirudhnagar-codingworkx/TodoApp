import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native'
import React, { useCallback, useEffect, useState }  from 'react'
import { getUsers } from '../services/apiServices';
import UserCard from '../components/UserCard';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../../../navigation/routes';
import { SafeAreaProvider } from 'react-native-safe-area-context';


const UserListing = () => {
    const [users,setUsers] = useState([]);
    const [error,setError] = useState(null);
    const [loading,setLoading] = useState(false);
    const navigation = useNavigation();
  
    useEffect(()=>{
        setError(null);
        setLoading(true);
        const getUsersData = async ()=>{
            try{
            const usersData = await getUsers();
            if(usersData){
                setUsers(usersData);
            }
        }catch(err){
            setError(err.message)
        }finally{
            setLoading(false)
        }
        }
        getUsersData();
    },[])

    const showUser = useCallback((user)=>{
        navigation.navigate(Routes.User,{
            user: user
        })
    },[navigation])

    const renderUser = useCallback(({item})=>{
        return(
            <View style={styles.userCard}>
            <UserCard 
            user={item}
            showUser = {showUser}
            />
            </View>
        )
    },[showUser])
    if(error){
        return(
            <View>
                <Text>{error}</Text>
            </View>
        )
    }

  return (
    <SafeAreaProvider>
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.headingText}>Users</Text>
      </View>
      <View style={styles.userList}>
        {loading && <Text>Loading Users Please Wait..</Text>}
        <FlatList
        data={users}
        renderItem={renderUser}
        keyExtractor={(item)=>item.id.toString()}
        />
      </View>
    </View>
    </SafeAreaProvider>
  )
}

const styles= StyleSheet.create({
    container:{
        flex: 1,
        gap: 7
    },
    heading:{
        alignItems: "center"
    },
    headingText:{
        fontWeight: 700,
        fontSize: 20
    },
    userList:{
        flex: 1
    },
    userCard:{
        marginVertical: 10,
        marginHorizontal: 16
    }
})

export default UserListing