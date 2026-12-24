import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Listing = () => {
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
          {/* <View style={styles.filterTodo}>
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
          </View> */}compe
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
  )
}

export default Listing

const styles = StyleSheet.create({})