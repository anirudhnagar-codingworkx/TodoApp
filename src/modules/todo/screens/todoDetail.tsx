import { View, Text, Button, Image } from 'react-native'
import React from 'react'

interface props{
    route:{
        params:{
            remaining:number,
            onTap:()=>{}
        }
    }
}

const TodoDetail = (props:props) => {
    console.log('Props -> ', props)
    const {remaining,onTap} = props.route.params
  return (
    <View>
      <Text>{remaining} Details of Todo</Text>
      <Button
      onPress={onTap}
      title='Hello'
      />
      <Image
      source={{uri:"https://picsum.photos/seed/1/600"}}
      style={{width: 200, height: 200}}
      />
    </View>
  )
}

export default TodoDetail