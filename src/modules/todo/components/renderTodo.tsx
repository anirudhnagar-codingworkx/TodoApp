import React, { useCallback } from "react"
import { View,Pressable,Text,Image } from "react-native"
import { styles } from "../../../../App"
import { figures } from "../../../assets"
import { type Todo } from "../../../../App"


export const RenderTodo = React.memo(({item ,onEdit, onDelete, checkedId, onCheck})=>{
    return(
      <View style={styles.todoCard}>
        <Pressable onPress={()=>onCheck(item.id)} style={styles.todoStats}>
          <View style={styles.checkBoxContainer}>
            <View style={[styles.checkBox,{backgroundColor: checkedId===item.id?'#4169E1':'#FFFFFF'}]}></View>
          </View>
          <View style={styles.todo}>
            <View style={styles.todoHeading}>
              <Text style={styles.todoHeadingText}>{item.title}</Text>
            </View>
            <View style={styles.todoDescription}>
              <Text style={styles.todoDescriptionText}>{item.description}</Text>
            </View>
          </View>
        </Pressable>
        <View style={styles.todoTools}>
          <Pressable style={styles.editButton} onPress={()=>onEdit(item)}>
            <Image source={figures.editIcon} style={styles.editButton}/>
          </Pressable>
          <Pressable style={styles.deleteButton} onPress={()=>onDelete(item)}>
            <Image source={figures.deleteIcon} style={[styles.deleteButton, {paddingLeft: 10}]} />
          </Pressable>
        </View>
      </View>
    )
  })