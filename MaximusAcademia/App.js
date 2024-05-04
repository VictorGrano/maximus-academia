<<<<<<< HEAD
import { useState, useEffect } from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons"; // Importe os ícones do pacote que você está usando
import AsyncStorage from "@react-native-async-storage/async-storage";
import WelcomeScreen from "./screens/WelcomeScreen";
import LoginScreen from "./screens/Login";
import RegistroScreen from "./screens/Register";
import UserScreen from "./screens/UserScreen";
import ProfileScreen from "./screens/ProfileScreen";
import SettingsScreen from "./screens/SettingsScreen";
import PersonalScreen from "./screens/PersonalScreen";
import TimerScreen from "./screens/TimerScreen";
import TreinosScreen from "./screens/TreinosScreen";
import ExercicioScreen from "./screens/ExerciciosScreen";
import SobreScreen from "./screens/Sobre";
import CompartilharScreen from "./screens/Compartilhar";
import MensalidadeScreen from "./screens/Mensalidade";
import ExerciseSearchScreen from "./screens/Busca";
import GerenciarMensalidadesScreen from "./screens/GerenciarMensalidades";
import GerenciarAcademiaScreen from "./screens/GerenciarAcademia";
import GerenciarUsuariosScreen from "./screens/GerenciarUsuarios";
import DetalhesUsuarioScreen from "./screens/DetalhesUsuario";
import GerenciarPlanosScreen from "./screens/GerenciarPlanos";
import GerenciarPersonaisScreen from "./screens/GerenciarPersonais";
import CriarTreinosScreen from "./screens/CriaTreinos";
=======
import { useState, useEffect } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // Importe os ícones do pacote que você está usando
import AsyncStorage from '@react-native-async-storage/async-storage';
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/Login';
import RegistroScreen from './screens/Register';
import UserScreen from './screens/UserScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import PersonalScreen from './screens/PersonalScreen';
import TimerScreen from './screens/TimerScreen';
import TreinosScreen from './screens/TreinosScreen';
import ExercicioScreen from './screens/ExerciciosScreen';
import SobreScreen from './screens/Sobre';
import CompartilharScreen from './screens/Compartilhar';
import MensalidadeScreen from './screens/Mensalidade';
import ExerciseSearchScreen from './screens/Busca';
import GerenciarMensalidadesScreen from './screens/GerenciarMensalidades';
import GerenciarAcademiaScreen from './screens/GerenciarAcademia';
import GerenciarUsuariosScreen from './screens/GerenciarUsuarios';
import DetalhesUsuarioScreen from './screens/DetalhesUsuario';
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MyTabs({ tipoUsuario }) {
  return (
    <Tab.Navigator
      screenOptions={{
<<<<<<< HEAD
        tabBarStyle: { backgroundColor: "black" }, // Define a cor preta para o item destacado
=======
        tabBarStyle: { backgroundColor: 'black' }, // Define a cor preta para o item destacado
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
      }}
    >
      <Tab.Screen
        name="Home"
<<<<<<< HEAD
        component={
          tipoUsuario === "personal" || tipoUsuario === "admin"
            ? PersonalScreen
            : UserScreen
        }
=======
        component={tipoUsuario === 'personal' || tipoUsuario === 'admin' ? PersonalScreen : UserScreen}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Treinos"
        component={TreinosScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="barbell" color={color} size={size} />
          ),
          headerShown: false,
        }}
      />
<<<<<<< HEAD
      {tipoUsuario === "usuario" ? (
=======
      {tipoUsuario === 'usuario' ? (
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        <Tab.Screen
          name="Mensalidades"
          component={MensalidadeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cash" color={color} size={size} />
            ),
            headerShown: false,
          }}
        />
<<<<<<< HEAD
      ) : tipoUsuario === "admin" ? (
=======
      ) : tipoUsuario === 'admin' ? (
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        <Tab.Screen
          name="Gerenciar Academia"
          component={GerenciarAcademiaScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people-circle" color={color} size={size} />
            ),
            headerShown: false,
          }}
        />
<<<<<<< HEAD
      ) : tipoUsuario === "personal" ? (
=======
      ) : tipoUsuario === 'personal' ? (
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        <Tab.Screen
          name="Gerenciar Usuários"
          component={GerenciarUsuariosScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people" color={color} size={size} />
            ),
            headerShown: false,
          }}
        />
      ) : null}
      <Tab.Screen
        name="Configurações"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" color={color} size={size} />
          ),
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
}

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState(null);
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const bootstrapAsync = async () => {
      let userToken, userType;

      try {
<<<<<<< HEAD
        userToken = await AsyncStorage.getItem("userToken");
        userType = await AsyncStorage.getItem("userType");
      } catch (e) {
        console.log("Erro!", e);
=======
        userToken = await AsyncStorage.getItem('userToken');
        userType = await AsyncStorage.getItem('userType');
      } catch (e) {
        console.log('Erro!', e)
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
      }

      setUserToken(userToken);
      setUserType(userType);
      setIsLoading(false);
    };

    bootstrapAsync();
  }, []);

  if (isLoading) {
<<<<<<< HEAD
    return <View>{/* Exibir um componente de carregamento aqui */}</View>;
=======
    return (
      <View>
        {/* Exibir um componente de carregamento aqui */}
      </View>
    );
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
  }

  return (
    <NavigationContainer>
<<<<<<< HEAD
      <Stack.Navigator
        initialRouteName={userToken ? "UserScreen" : "Welcome"}
        screenOptions={{
          headerStyle: {
            backgroundColor: "#333333", // Cor de fundo do cabeçalho
          },
          headerTitleStyle: {
            color: "white", // Cor do texto do cabeçalho
          },
          headerTintColor: "white", // Cor da seta de voltar
          headerTitleAlign: "center", // Alinhamento do texto do cabeçalho
        }}
      >
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{ title: "Welcome", headerShown: false }}
=======
      <Stack.Navigator initialRouteName={userToken ? 'UserScreen' : 'Welcome'}
        screenOptions={{
          headerStyle: {
            backgroundColor: '#333333', // Cor de fundo do cabeçalho
          },
          headerTitleStyle: {
            color: 'white', // Cor do texto do cabeçalho
          },
          headerTintColor: 'white', // Cor da seta de voltar
          headerTitleAlign: 'center', // Alinhamento do texto do cabeçalho
        }}>
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{ title: 'Welcome', headerShown: false }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
<<<<<<< HEAD
          options={{ title: "Login", headerShown: false }}
=======
          options={{ title: 'Login', headerShown: false }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Register"
          component={RegistroScreen}
<<<<<<< HEAD
          options={{ title: "Register", headerShown: false }}
=======
          options={{ title: 'Register', headerShown: false }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
<<<<<<< HEAD
          options={{ title: "Editar Perfil" }}
=======
          options={{ title: 'Editar Perfil' }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Timer"
          component={TimerScreen}
<<<<<<< HEAD
          options={{ title: "Timer" }}
=======
          options={{ title: 'Timer' }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Exercicios"
          component={ExercicioScreen}
<<<<<<< HEAD
          options={{ title: "Exercicios" }}
=======
          options={{ title: 'Exercicios' }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Sobre"
          component={SobreScreen}
<<<<<<< HEAD
          options={{ title: "Sobre" }}
=======
          options={{ title: 'Sobre' }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Compartilhar"
          component={CompartilharScreen}
<<<<<<< HEAD
          options={{ title: "Compartilhar" }}
=======
          options={{ title: 'Compartilhar' }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Biblioteca"
          component={ExerciseSearchScreen}
<<<<<<< HEAD
          options={{ title: "Biblioteca de Exercícios" }}
        />
        <Stack.Screen
          name="CriaTreinos"
          component={CriarTreinosScreen}
          options={{ title: "Cria Treinos" }}
=======
          options={{ title: 'Biblioteca de Exercícios' }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Gerenciar Mensalidades"
          component={GerenciarMensalidadesScreen}
<<<<<<< HEAD
          options={{ title: "Mensalidades" }}
=======
          options={{ title: 'Mensalidades' }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Gerenciar Usuários"
          component={GerenciarUsuariosScreen}
<<<<<<< HEAD
          options={{ title: "Gerenciar Usuários" }}
        />
        <Stack.Screen
          name="Gerenciar Planos"
          component={GerenciarPlanosScreen}
          options={{ title: "Gerenciar Planos" }}
        />
        <Stack.Screen
          name="Gerenciar Personais"
          component={GerenciarPersonaisScreen}
          options={{ title: "Gerenciar Personais" }}
=======
          options={{ title: 'Gerenciar Usuários' }}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        />
        <Stack.Screen
          name="Detalhes Usuario"
          component={DetalhesUsuarioScreen}
<<<<<<< HEAD
          options={{ title: "Detalhes do Usuário" }}
        />
        <Stack.Screen
          name="UserScreen"
          options={{ title: "Maximus Academia", headerLeft: false }}
        >
          {({ route }) => (
            <MyTabs
              tipoUsuario={route.params ? route.params.tipoUsuario : userType}
            />
=======
          options={{ title: 'Detalhes do Usuário' }}
        />
        <Stack.Screen
          name="UserScreen"
          options={{ title: 'Maximus Academia', headerLeft: false }}>
          {({ route }) => (
            <MyTabs tipoUsuario={route.params ? route.params.tipoUsuario : userType} />
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
