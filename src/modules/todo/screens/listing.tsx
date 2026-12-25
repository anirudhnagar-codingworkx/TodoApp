// import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { StatusBar, StyleSheet, Text, TextInput, useColorScheme, View,Image, TouchableOpacity,Pressable,FlatList } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useCallback, useState } from 'react';
import { figures } from '../../../assets';
import { RenderTodo } from '../components/renderTodo';
import { Header } from '../components/Header';
import { styles } from '../../../../App';
import { StackActions, useNavigation } from '@react-navigation/native';
import { Routes } from '../../../navigation/routes';

export interface Todo{
  id: string,
  title: string,
  description: string
}

function Listing() {
  const [todos,setTodos] = useState<Todo[]>([]);
  const [title,setTitle] = useState('');
  const [description,setDescription] = useState('');
  const [editing,setEditing] = useState(null);
  const [remaining,setRemaining] = useState(5);
  const [checkedId,setCheckedId] = useState(null);

  const navigation = useNavigation();

  const onSave = useCallback(()=>{
    if (!title.trim()) return;

    if(editing){
      setTodos((prev)=>
        prev.map((item)=>
          item.id===editing?{...item, title: title.trim(),description: description.trim()}:item
        )
      )
      setEditing(null);
    }else{
      const newTodo = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim()
      }
      console.log(newTodo)
      setTodos((prev)=>[newTodo,...prev]);
    }
    setTitle('');
    setDescription('');
  },[title,editing])

  const onCheck = useCallback((id)=>{
    setCheckedId((prev)=>prev===id?null:id)
  },[])

  const onEdit = useCallback((item)=>{
    setEditing(item.id);
    setTitle(item.title);
    setDescription(item.description);
  },[])

  const onCancelEdit = useCallback(()=>{
    setEditing(null);
    setTitle('');
    setDescription('');
  },[])

  const onDelete = useCallback((item)=>{
    setTodos((prev)=>
      prev.filter((todo)=>
        todo.id!==item.id
      )
    )
    if(editing===item.id){
      onCancelEdit();
    }
  },[editing,onCancelEdit])
  const renderItem =useCallback(({item}:{item:Todo})=>{
    return(
      <RenderTodo 
      item = {item}
      onEdit = {onEdit}
      onDelete = {onDelete}
      checkedId = {checkedId}
      onCheck = {onCheck}
      />
    )
  },[checkedId,onDelete,onCheck,onEdit])
  
  
  return (
    <SafeAreaProvider>
      <View
      style={styles.container}
      >
        {/*<View
        style={styles.header}
        >
          <View style={styles.headerContainer1}>
            <View style={styles.heading1}>
              <Text style={styles.headingText1} >My Tasks</Text>
            </View>
            <View style={styles.background1}>
              <Text style={styles.backgroundText1}>{remaining} Tasks remaining</Text>
            </View>
             </View>
          <View style={styles.headerContainer2}>
            <Text style={styles.headerText2}>Stay Organized and Get Things Done.</Text>
          </View>

        </View>*/}
        <Header remaining={remaining} />
        <View 
        style={styles.mainContent}
        >
          <View style={styles.todoForm}>
            <TextInput style={styles.inputTodo} value={title} onChangeText={setTitle}></TextInput>
            <TouchableOpacity style={styles.button} activeOpacity={0.5} onPress={onSave}>
              <View style={styles.addIcon}>
                <Image source={figures.addIcon}
                style={styles.addIconFigure}/>
              </View>
              <View style={styles.addTextContainer}>
                <Text style={styles.addText}>
                  Add
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.filterTodo}>
            <View style={styles.filterTab1}>
              <View style={styles.allTab}>
                <Text style={styles.allTabText}>All</Text>
              </View>
            </View>
            <View style={styles.filterTab2}>
              <View style={styles.pendingTab}>
                <Text style={styles.pendingTabText}>Pending</Text>
              </View>
            </View>
            <View style={styles.filterTab3}>
              <View style={styles.completedTab}>
              <Text style={styles.completedTabText}>Completed</Text>
              </View>
            </View>
          </View>
          <View style={styles.todoList}>
            <FlatList
             data={todos}
             renderItem={renderItem}
             keyExtractor= {item => item.id}
             ListEmptyComponent={<View style={{flex: 1,justifyContent: 'center', alignItems: 'center'}}><Text onPress={()=>{
              // navigation.dispatch(
              //   StackActions.push(Routes.TodoDetail,{})

              // )
              navigation.navigate(Routes.TodoDetail,{
                remaining: remaining,
                onTap:()=>{
                  console.log("hello parent!")

                }
              })

             }}>Enter todos</Text></View>}
             />
          </View>
        </View>
      </View>
    </SafeAreaProvider>
  );
}

export default Listing


// 1. push vs navigate
// 2. fetch vs axios
// 3. interceptors in axios
// 4. benefits of axios over fetch
// 5. bottomtab navigation
// 6. drawer navigation 
// 7. 

