import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Listing from "../modules/todo/screens/listing"
import { Routes } from "./routes";
import TodoDetail from "../modules/todo/screens/todoDetail";

const Stack = createNativeStackNavigator();

export default function MainNavigator(){
    return(
        <NavigationContainer>
            <Stack.Navigator
            initialRouteName= {Routes.Home}
            >
                <Stack.Screen
                name = {Routes.Home}
                component={Listing} 
                options={{
                    headerShown: false
                }}
                />
                <Stack.Screen
                name = {Routes.TodoDetail}
                component={TodoDetail}
                />

            </Stack.Navigator>
        </NavigationContainer>
    )
}