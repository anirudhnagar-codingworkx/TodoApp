/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, Text, TextInput, useColorScheme, View,Image, TouchableOpacity,Pressable,FlatList } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useState } from 'react';
import { figures } from './src/assets';

function App() {
  const [todos,setTodos] = useState([]);
  const [title,setTitle] = useState('');
  const [description,setDescription] = useState('');
  const [editing,setEditing] = useState(null);
  const [remaining,setRemaining] = useState(0);
  const [checkedId,setCheckedId] = useState(null);

  function onSave(){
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
      setTodos((prev)=>[newTodo,...prev]);
    }
    setTitle('');
    setDescription('');
  }
  function onEdit(item){
    setEditing(item.id);
    setTitle(item.title);
    setDescription(item.description);
  }

  function onCancelEdit(){
    setEditing(null);
    setTitle('');
    setDescription('');
  }

  function onDelete(item){
    setTodos((prev)=>
      prev.filter((todo)=>
        todo.id!==item.id
      )
    )
    if(editing===item.id){
      onCancelEdit();
    }
  }
  function renderTodo({item}){
    return(
      <View style={styles.todoCard}>
        <Pressable onPress={()=>setCheckedId(item.id)} style={styles.todoStats}>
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
            <Image source={figures.deleteIcon} style={styles.deleteButton}/>
          </Pressable>
        </View>
      </View>
    )
  }
  
  
  return (
    <SafeAreaProvider>
      <View
      style={styles.container}
      >
        <View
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

        </View>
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
             renderItem={renderTodo}
             keyExtractor= {item => item.id}
             />
          </View>
        </View>
      </View>
    </SafeAreaProvider>
  );
}

// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       {/* <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       /> */}
//       <View style = {{
//         flexDirection:'row',
//         width:'100%',
//         backgroundColor:'red',
//         paddingHorizontal:16,
//         alignItems:'center',
//         justifyContent:'center',
//         gap:8
//       }}>
//         {/* <View style = {{
//           backgroundColor:'yellow',
//           height:40,
//           width:301,
//           flexDirection:'row',
//           alignItems:'center',
//           paddingHorizontal:16,
//           gap:10

//         }}>
//         <View style={{
//           width:20,
//           height:20,
//           backgroundColor:'cyan'
//         }}/>
//         <Text>Search</Text>

//         </View> */}
//         <TextInput
//         value='helalvalueoo'
//        style={{
//          backgroundColor:'yellow',
//           height:40,
//           width:301,
//           flexDirection:'row',
//           alignItems:'center',
//           paddingHorizontal:16,
//           gap:10
//        }}
//         />
//         <View style={{
//           width:20,
//           height:20,
//           backgroundColor:'cyan'
//         }}>

//         </View>

//       </View>
//     </View>
//   );
// }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'white',
    // justifyContent:'center',
    // alignItems:'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    gap: 24
  },
  header: {
    marginVertical: 24,
    paddingVertical: 24,
    width: '100%',
    height: 58,
    gap: 4
  },
  headerContainer1: {
    flexDirection: 'row',
    width: '100%',
    height: 34,
    justifyContent: 'space-between'
  },
  heading1:{
    width: 126.36,
    height: 34
  },
  headingText1:{
    width: '100%',
    height: 34,
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  background1:{
    width: 127.38,
    height: 24,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
    color: '#EEF2FF'
  },
  backgroundText1:{
    width: 103.38,
    height: 16,
    fontSize: 12,
    fontWeight: 'medium',
    lineHeight: 16,
    letterSpacing: 0.1,
    color: '#3730A3'
  },
  headerContainer2 :{
    width: '100%',
    height: 20
  },
  headerText2:{
    width: '100%',
    height: 20,
    fontSize: 14,
    fontWeight: 400,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#475569'
  },
  mainContent: {
    width: '100%',
    height: 754,
    paddingBottom: 38,
    gap: 16
  },
  todoForm:{
    flexDirection: 'row',
    width: '100%',
    height: 46,
    gap: 8
  },
  inputTodo:{
    flex: 1,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingTop: 13,
    paddingBottom: 14,
    paddingHorizontal: 12,
  },
  button:{
    flexDirection: 'row',
    // width: 81.45,
    // height: 44,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 4,
    backgroundColor:'#4F46E5'
  },
  addIcon:{
    width: 18,
    height: 18
  },
  addIconFigure:{
    width: '100%',
    height: '100%',
    tintColor: '#FFFFFF'
  },
  addTextContainer: {
    width: 27.45,
    height: 20
  },
  addText:{
    width: '100%',
    height: '100%',
    fontSize: 14,
    fontWeight: 600,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#FFFFFF'
  },
  filterTodo:{
    width: '100%',
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    padding: 4,
    gap: 4,
    flexDirection: 'row',
    color: '#F1F5F9',
    borderColor: '#E2E8F0'
  },
  filterTab1:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 34,
    borderRadius: 6,
    paddingVertical: 8,
    // paddingHorizontal: 47.44,
    backgroundColor: '#4F46E5'
  },
  allTab:{
    width: 15.78,
    height: 18
  },
  allTabText:{
    width:'100%',
    height: '100%',
    fontWeight: 500,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#FFFFFF'
  },
  filterTab2:{
    width: 110.67,
    height: 34,
    borderRadius: 6,
    paddingVertical: 8,
    paddingRight: 29.89,
    paddingLeft: 29.87,

  },
  pendingTab:{
    width: 50.91,
    height: 18
  },
  pendingTabText:{
    width: '100%',
    height: '100%',
    fontWeight: 500,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#475569'
  },
  filterTab3:{
    width: 110.66,
    height: 34,
    borderRadius: 6,
    paddingVertical: 8,
    paddingRight: 21.41,
    paddingLeft: 21.39
  },
  completedTab:{
    width: 67.86,
    height: 18
  },
  completedTabText:{
    width: '100%',
    height: '100%',
    fontWeight: 500,
    fontSize: 13,
    letterSpacing: 0,
    lineHeight: 18,
    color: '#475569'
  },
  todoList:{
    flex: 1,
    width: '100%',
    gap: 12
  },
  todoCard:{
    width: '100%',
    height: 118,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 12,
    flexDirection: 'row',
    borderColor: '#E2E8F0',
  },
  todoStats:{
    width: 236,
    height: 84,
    gap: 12,
    flexDirection: 'row',
  },
  checkBoxContainer:{
    width: 20,
    height: 22,
    paddingTop: 2
  },
  checkBox:{
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#64748B',
  },
  todo:{
    width: 204,
    height: 84,
    gap: 4
  },
  todoHeading:{
    width: 204,
    height: 44
  },
  todoHeadingText:{
    width: '100%',
    height: '100%',
    fontWeight: 600,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: -0.1,
    color: '#000000'
  },
  todoDescription:{
    width: 204,
    height: 36
  },
  todoDescriptionText:{
    width: '100%',
    height: '100%',
    fontWeight: 400,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#475569'
  },
  todoTools:{
    width: 68,
    height: 32,
    gap: 4,
    flexDirection: 'row'
  },
  editButton:{
    width: 18,
    height: 18
  },
  deleteButton:{
    width: 18,
    height: 18
  }
});

export default App;

// 1. auo save off
// 2. yarn setup
// 3. png 3x


// 1. create -> title, desction.
// 2. todo listing
// 3. search
// 4. delete
// 5. edit

// CRUD