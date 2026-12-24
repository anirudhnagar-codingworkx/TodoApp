import { View, Text } from 'react-native'
import React from 'react'
import { styles } from '../../../../App'

export const Header = React.memo(({remaining}:{remaining: number})=>{
  return (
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
  )
})

// export default Header