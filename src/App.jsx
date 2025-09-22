
import { Suspense } from 'react';
import './App.css';
import Bottles from './components/bottles';

const promiseBottles = fetch('bottles.json').then(res => res.json());

function App() {
  return (
    <>
    <h1>Learning React</h1>
      <Suspense fallback={<h2>Bottles Are Loading</h2>}>
        <Bottles promiseBottles={promiseBottles} ></Bottles>
      </Suspense>
    </>
  )
}

export default App
