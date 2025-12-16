import './css/index.css';
import Pause from './assets/pausa.png';
import Play from './assets/play.png';
import Replay from './assets/replay.png';
import Increment from './assets/pra-cima.png';
import Decrement from './assets/pra-baixo.png';
import { useState, useRef, useEffect } from 'react';

function App() {
  const [breakLength, setBreakLength] = useState(5);
  const [sessionLength, setSessionLength] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25*60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('Session');
  const intervalRef = useRef(null);

  function formatTime(seconds){
    const min = Math.floor(seconds/60);
    const sec = seconds % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  function toggleTimer(){
    if(isRunning){
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsRunning(false);
    } else{
      setIsRunning(true);
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
  }

  useEffect(() => {
    if(timeLeft === 0){
      const audio = document.getElementById('beep');
      audio.currentTime = 0;
      audio.play();
      
      if(mode === 'Session'){
        setMode('Break');
        setTimeLeft(breakLength * 60);
      } else{
        setMode('Session');
        setTimeLeft(sessionLength * 60);
      }
    }
  }, [timeLeft, mode, breakLength, sessionLength]);

  function reset(){
    clearInterval(intervalRef.current);
    intervalRef.current = null;

    setBreakLength(5);
    setSessionLength(25);
    setTimeLeft(25 * 60);
    setMode('Session');
    setIsRunning(false);

    const audio = document.getElementById('beep');
    audio.pause();
    audio.currentTime = 0;
  }

  return (
    <div className="container">
      <div className='time-panel'>
        <h3 id='timer-label'>{mode}</h3>
        <h1 id='time-left'>{formatTime(timeLeft)}</h1>
        <div className='control-buttons'>
          <button id='start_stop' onClick={toggleTimer}><img src={isRunning ? Pause : Play}></img></button>
          <button id='reset' onClick={reset}><img src={Replay}></img></button>
        </div>
      </div>
      <div className='break-session'>
        <div className='break'>
          <h3 id='break-label'>Break Length</h3>
          <div className='break-buttons'>
            <button id='break-decrement' onClick={() => !isRunning && breakLength > 1 && setBreakLength(breakLength - 1)}><img src={Decrement}></img></button>
            <h3 id='break-length'>{breakLength}</h3>
            <button id='break-increment' onClick={() => !isRunning && breakLength < 60 && setBreakLength(breakLength + 1)}><img src={Increment}></img></button>
          </div>
        </div>
        <div className='session'>
          <h3 id='session-label'>Session Length</h3>
          <div className='break-buttons'>
            <button id='session-decrement' onClick={() => {if(!isRunning && sessionLength > 1) {const newValue = sessionLength - 1; setSessionLength(newValue); setTimeLeft(newValue * 60);}}}><img src={Decrement}></img></button>
            <h3 id='session-length'>{sessionLength}</h3>
            <button id='session-increment' onClick={() => {if(!isRunning && sessionLength < 60) {const newValue = sessionLength + 1; setSessionLength(newValue); setTimeLeft(newValue * 60);}}}><img src={Increment}></img></button>
          </div>
        </div>
      </div>
      <audio id='beep' src='https://cdn.freecodecamp.org/testable-projects-fcc/audio/BeepSound.wav'></audio>
    </div>
  );
}

export default App;
