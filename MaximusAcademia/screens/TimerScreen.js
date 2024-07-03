import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer';

const TimerScreen = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTimerMode, setIsTimerMode] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [key, setKey] = useState(0); // Add key state to force rerender

  useEffect(() => {
    let interval = null;
    if (isPlaying && !isTimerMode) {
      interval = setInterval(() => {
        setTimerSeconds(timerSeconds => timerSeconds + 1);
      }, 1000);
    } else if (!isPlaying && timerSeconds !== 0) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isPlaying, isTimerMode, timerSeconds]);

  const handleStart = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleRestart = () => {
    setIsPlaying(false);
    setKey(prevKey => prevKey + 1); // Change the key to restart the timer
    setTimerMinutes(0);
    setTimerSeconds(0);
  };

  const formatTime = (time) => {
    return time < 10 ? `0${time}` : `${time}`;
  };

  const handleChangeMinutes = (text) => {
    const minutes = parseInt(text) || 0;
    if (minutes >= 0) {
      setTimerMinutes(minutes);
    }
  };

  const handleChangeSeconds = (text) => {
    const seconds = parseInt(text) || 0;
    if (seconds >= 0 && seconds <= 59) {
      setTimerSeconds(seconds);
    }
  };

  const toggleMode = () => {
    setIsTimerMode(!isTimerMode);
  };

  return (
    <View style={styles.container}>
      {isTimerMode ? (
        <CountdownCircleTimer
          key={key} // Use key to force re-render
          isPlaying={isPlaying}
          duration={timerMinutes * 60 + timerSeconds}
          size={200}
          colors={['#2DCC70']}
          onComplete={() => setIsPlaying(false)}
        >
          {({ remainingTime }) => (
            <View style={styles.timerContainer}>
              <Text style={styles.timer}>
                {formatTime(Math.floor(remainingTime / 60))}:
                {formatTime(remainingTime % 60)}
              </Text>
            </View>
          )}
        </CountdownCircleTimer>
      ) : (
        <Text style={styles.timer}>
          {`${formatTime(timerMinutes)}:${formatTime(timerSeconds)}`}
        </Text>
      )}
      {isTimerMode && (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Minutos"
            keyboardType="numeric"
            value={formatTime(timerMinutes)}
            onChangeText={handleChangeMinutes}
          />
          <Text style={styles.inputSeparator}>:</Text>
          <TextInput
            style={styles.input}
            placeholder="Segundos"
            keyboardType="numeric"
            value={formatTime(timerSeconds)}
            onChangeText={handleChangeSeconds}
          />
        </View>
      )}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button} onPress={handleStart}>
          <Text style={styles.buttonText}>Iniciar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handlePause}>
          <Text style={styles.buttonText}>Pausar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleRestart}>
          <Text style={styles.buttonText}>Reiniciar</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.modeButton} onPress={toggleMode}>
        <Text style={styles.buttonText}>
          {isTimerMode ? 'Modo Cronômetro' : 'Modo Temporizador'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222222',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    width: 60,
    padding: 10,
    borderRadius: 5,
    textAlign: 'center',
    marginTop: 30,
  },
  inputSeparator: {
    color: 'white',
    fontSize: 20,
    marginHorizontal: 10,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  timer: {
    fontSize: 60,
    color: 'white',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginTop: 20,
  },
  button: {
    backgroundColor: '#2DCC70',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  modeButton: {
    backgroundColor: '#2DCC70',
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default TimerScreen;
