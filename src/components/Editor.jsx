import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setInputString,
  setStartState,
  addState,
  addTransition,
  addAcceptState,
  reset,
} from '../store/pdaSlice';

export default function Editor() {
  const dispatch = useDispatch();
  const [stateName, setStateName] = useState('');
  const [inputSymbol, setInputSymbol] = useState('');
  const [stackPop, setStackPop] = useState('');
  const [stackPush, setStackPush] = useState('');
  const [fromState, setFromState] = useState('');
  const [toState, setToState] = useState('');
  const [start, setStart] = useState('');
  const [accept, setAccept] = useState('');
  const [inputStr, setInputStr] = useState('');

  const states = useSelector((state) => state.pda.states);

  const handleAddState = () => {
    if (stateName.trim() !== '') {
      dispatch(addState(stateName.trim()));
      setStateName('');
    }
  };

  const handleAddTransition = () => {
    if (fromState && toState) {
      dispatch(
        addTransition({
          from: fromState,
          to: toState,
          input: inputSymbol,
          pop: stackPop,
          push: stackPush,
        })
      );
      setFromState('');
      setToState('');
      setInputSymbol('');
      setStackPop('');
      setStackPush('');
    }
  };

  const handleSubmitInput = () => {
    dispatch(setInputString(inputStr));
  };

  const handleSetStart = () => {
    if (start) {
      dispatch(setStartState(start));
    }
  };

  const handleAddAccept = () => {
    if (accept) {
      dispatch(addAcceptState(accept));
      setAccept('');
    }
  };

  const handleReset = () => {
    dispatch(reset());
    setInputStr('');
  };

  return (
    <div className="bg-gray-800 rounded p-6 w-full max-w-xl mb-6">
      <h2 className="text-3xl mb-4 font-semibold">PDA Editor</h2>

      <div className="mb-4">
        <h3 className="text-xl mb-2 font-medium">States</h3>
        <input
          type="text"
          placeholder="New state name"
          value={stateName}
          onChange={(e) => setStateName(e.target.value)}
          className="p-2 rounded mr-2 text-black"
        />
        <button onClick={handleAddState} className="bg-green-600 p-2 rounded hover:bg-green-700">
          Add State
        </button>
        <div className="mt-2">
          <strong>Existing States:</strong> {states.join(', ')}
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-xl mb-2 font-medium">Transitions</h3>
        <select
          value={fromState}
          onChange={(e) => setFromState(e.target.value)}
          className="p-2 rounded mr-2 text-black"
        >
          <option value="">From State</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={toState}
          onChange={(e) => setToState(e.target.value)}
          className="p-2 rounded mr-2 text-black"
        >
          <option value="">To State</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Input symbol"
          value={inputSymbol}
          onChange={(e) => setInputSymbol(e.target.value)}
          className="p-2 rounded mr-2 text-black"
          maxLength={1}
        />
        <input
          type="text"
          placeholder="Stack pop symbol"
          value={stackPop}
          onChange={(e) => setStackPop(e.target.value)}
          className="p-2 rounded mr-2 text-black"
          maxLength={1}
        />
        <input
          type="text"
          placeholder="Stack push symbol"
          value={stackPush}
          onChange={(e) => setStackPush(e.target.value)}
          className="p-2 rounded mr-2 text-black"
          maxLength={1}
        />
        <button
          onClick={handleAddTransition}
          className="bg-blue-600 p-2 rounded hover:bg-blue-700 mt-2"
        >
          Add Transition
        </button>
      </div>

      <div className="mb-4">
        <h3 className="text-xl mb-2 font-medium">Start State</h3>
        <select
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="p-2 rounded mr-2 text-black"
        >
          <option value="">Select Start State</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button onClick={handleSetStart} className="bg-yellow-600 p-2 rounded hover:bg-yellow-700">
          Set Start
        </button>
      </div>

      <div className="mb-4">
        <h3 className="text-xl mb-2 font-medium">Accept States</h3>
        <select
          value={accept}
          onChange={(e) => setAccept(e.target.value)}
          className="p-2 rounded mr-2 text-black"
        >
          <option value="">Select Accept State</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button onClick={handleAddAccept} className="bg-indigo-600 p-2 rounded hover:bg-indigo-700">
          Add Accept
        </button>
      </div>

      <div className="mb-4">
        <h3 className="text-xl mb-2 font-medium">Input String</h3>
        <input
          type="text"
          placeholder="Input string for simulation"
          value={inputStr}
          onChange={(e) => setInputStr(e.target.value)}
          className="p-2 rounded text-black w-full"
        />
        <button onClick={handleSubmitInput} className="bg-teal-600 p-2 rounded mt-2 hover:bg-teal-700">
          Submit Input
        </button>
      </div>

      <button
        onClick={handleReset}
        className="bg-red-600 p-2 rounded hover:bg-red-700 w-full"
      >
        Reset PDA
      </button>
    </div>
  );
}
