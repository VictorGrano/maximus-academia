import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const TimerScreen = () => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isTimer, setIsTimer] = useState(false);

  function toggle() {
    setIsActive(!isActive);
  }

  function reset() {
    setSeconds(0);
    setIsActive(false);
  }

  function switchMode() {
    setIsTimer(!isTimer);
    reset();
  }

  useEffect(() => {
    let interval = null;
    if (isActive && !isTimer) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else if (isActive && isTimer) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds - 1);
      }, 1000);
    } else if (!isActive && seconds !== 0 && !isTimer) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds, isTimer]);

  return (
    <View style={styles.container}>
      <Text style={styles.time}>{isTimer ? `Tempo restante: ${seconds}s` : `Cronômetro: ${seconds}s`}</Text>
      <Button title={isActive ? 'Pausar' : 'Iniciar'} onPress={toggle} />
      <Button title="Resetar" onPress={reset} />
      <Button title={isTimer ? 'Mudar para Cronômetro' : 'Mudar para Temporizador'} onPress={switchMode} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  time: {
    fontSize: 48,
    marginBottom: 30,
  },
});

export default TimerScreen;
