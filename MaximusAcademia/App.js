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
import MensalidadeScreen from "./screens/Mensalidade";
import ExerciseSearchScreen from "./screens/Busca";
import GerenciarMensalidadesScreen from "./screens/GerenciarMensalidades";
import GerenciarAcademiaScreen from "./screens/GerenciarAcademia";
import GerenciarUsuariosScreen from "./screens/GerenciarUsuarios";
import DetalhesUsuarioScreen from "./screens/DetalhesUsuario";
import CriarTreinosScreen from "./screens/CriaTreinos";
import GerenciarPersonaisScreen from "./screens/GerenciarPersonais";
import AddExerciseToTrainingScreen from "./screens/AddExercise";
import VisualizarExerciciosScreen from "./screens/VisualizaExercicio";
import ExerciseDetailScreen from "./screens/ExerciseDetailScreen";
import GerenciarPlanosScreen from "./screens/GerenciarPlanos";
import EditarPredefinidosScreen from "./screens/EditarPredefinidosScreen";
import EditarExerciciosPredefinidosScreen from "./screens/EditarExerciciosPredefinidosScreen";
import LoadingScreen from "./screens/Loading";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MyTabs({ tipoUsuario }) {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: { backgroundColor: "black", borderTopWidth: 0, elevation: 0 }, // Remove o traço branco e define a cor preta para a barra de navegação
        tabBarLabelStyle: { color: "#FFFFFF" }, // Define a cor do texto da barra de navegação
        tabBarItemStyle: { paddingVertical: 5 }, // Ajusta o tamanho dos botões da barra de navegação
      }}
    >
      <Tab.Screen
        name="Home"
        component={
          tipoUsuario === "personal" || tipoUsuario === "admin"
            ? PersonalScreen
            : UserScreen
        }
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={"#2DCC70"} size={size} />
          ),
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Treinos"
        component={TreinosScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="barbell" color={"#2DCC70"} size={size} />
          ),
          headerShown: false,
        }}
      />
      {tipoUsuario === "usuario" && (
        <Tab.Screen
          name="Mensalidades"
          component={MensalidadeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cash" color={"#2DCC70"} size={size} />
            ),
            headerShown: false,
          }}
        />
      )}
      {tipoUsuario === "admin" && (
        <Tab.Screen
          name="Gerenciar Academia"
          component={GerenciarAcademiaScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people-circle" color={"#2DCC70"} size={size} />
            ),
            headerShown: false,
          }}
        />
      )}
      {tipoUsuario === "personal" && (
        <Tab.Screen
          name="Gerenciar Usuários"
          component={GerenciarUsuariosScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people" color={"#2DCC70"} size={size} />
            ),
            headerShown: false,
          }}
        />
      )}
      <Tab.Screen
        name="Configurações"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" color={"#2DCC70"} size={size} />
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
        userToken = await AsyncStorage.getItem("userToken");
        userType = await AsyncStorage.getItem("userType");
      } catch (e) {
        console.log("Erro!", e);
      }

      setUserToken(userToken);
      setUserType(userType);
      setIsLoading(false);
    };

    bootstrapAsync();
  }, []);

  if (isLoading) {
    return <LoadingScreen/>;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={userToken ? "UserScreen" : "Welcome"}
        screenOptions={{
          headerStyle: {
            backgroundColor: "#333333", // Cor de fundo do cabeçalho
            shadowColor: "transparent", // Remove o traço branco em cima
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
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: "Login", headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={RegistroScreen}
          options={{ title: "Register", headerShown: false }}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: "Editar Perfil" }}
        />
        <Stack.Screen
          name="Timer"
          component={TimerScreen}
          options={{ title: "Timer" }}
        />
        <Stack.Screen
          name="Exercicios"
          component={ExercicioScreen}
          options={{ title: "Exercicios" }}
        />
        <Stack.Screen
          name="Sobre"
          component={SobreScreen}
          options={{ title: "Sobre" }}
        />
        <Stack.Screen
          name="Biblioteca"
          component={ExerciseSearchScreen}
          options={{ title: "Biblioteca de Exercícios" }}
        />
        <Stack.Screen
          name="Detalhe Exercicio"
          component={ExerciseDetailScreen}
          options={{ title: "Detalhes do Exercício" }}
        />
        <Stack.Screen
          name="CriaTreinos"
          component={CriarTreinosScreen}
          options={{ title: "Criar e Editar Treinos" }}
        />
        <Stack.Screen
          name="EditarPredefinidos"
          component={EditarPredefinidosScreen}
          options={{ title: "Criar e Editar Treinos Predefinidos" }}
        />
        <Stack.Screen
          name="Editar Exercícios Predefinidos"
          component={EditarExerciciosPredefinidosScreen}
          options={{ title: "Editar Exercícios" }}
        />
        <Stack.Screen
          name="Gerenciar Mensalidades"
          component={GerenciarMensalidadesScreen}
          options={{ title: "Mensalidades" }}
        />
        <Stack.Screen
          name="Gerenciar Planos"
          component={GerenciarPlanosScreen}
          options={{ title: "Planos" }}
        />
        <Stack.Screen
          name="Gerenciar Usuários"
          component={GerenciarUsuariosScreen}
          options={{ title: "Gerenciar Usuários" }}
        />
        <Stack.Screen
          name="Gerenciar Personais"
          component={GerenciarPersonaisScreen}
          options={{ title: "Gerenciar Personais" }}
        />
        <Stack.Screen
          name="Detalhes Usuario"
          component={DetalhesUsuarioScreen}
          options={{ title: "Detalhes do Usuário" }}
        />
        <Stack.Screen
          name="Adicionar Exercicio"
          component={AddExerciseToTrainingScreen}
          options={{ title: "Adicionar Exercícios" }}
        />
        <Stack.Screen
          name="Visualiza Exercicio"
          component={VisualizarExerciciosScreen}
          options={{ title: "Visualizar Exercícios" }}
        />
        <Stack.Screen
          name="UserScreen"
          options={{ title: "STF Academia", headerLeft: false }}
        >
          {({ route }) => (
            <MyTabs
              tipoUsuario={route.params ? route.params.tipoUsuario : userType}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
