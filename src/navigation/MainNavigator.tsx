import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Listing from "../modules/todo/screens/listing"
import { Routes } from "./routes";
import TodoDetail from "../modules/todo/screens/todoDetail";
import UserListing from "../modules/todo/screens/UserListing";
import User from "../modules/todo/screens/User";

const Stack = createNativeStackNavigator();

export default function MainNavigator(){
    return(
        <NavigationContainer>
            <Stack.Navigator
            initialRouteName= {Routes.Users}
            >
                <Stack.Screen
                name = {Routes.Home}
                component = {Listing} 
                options = {{
                    headerShown: false
                }}
                />
                <Stack.Screen
                name = {Routes.TodoDetail}
                component = {TodoDetail}
                />
                <Stack.Screen 
                name = {Routes.Users}
                component = {UserListing}
                />
                <Stack.Screen 
                name = {Routes.User}
                component = {User}
                />

            </Stack.Navigator>
        </NavigationContainer>
    )
}