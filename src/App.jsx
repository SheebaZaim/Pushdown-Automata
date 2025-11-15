import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import Editor from './components/Editor';
import Simulator from './components/Simulator';

function App() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
        <h1 className="text-4xl font-bold mb-6">PDA Explorer</h1>
        <PDAEditor />
        <PDASimulator />
      </div>
    </Provider>
  );
}

export default App;
