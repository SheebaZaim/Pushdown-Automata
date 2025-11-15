import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCurrentConfig } from '../store/pdaSlice';
import { simulatePDA } from '../utils/pdaLogic';
import ThreeDPDAView from './ThreeDPDAView'


export default function Simulator() {
  const dispatch = useDispatch();
  const pda = useSelector((state) => state.pda);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (pda.inputString) {
      const simulationSteps = simulatePDA(pda);
      setSteps(simulationSteps);
      setCurrentStep(0);
      if (simulationSteps.length > 0) {
        dispatch(setCurrentConfig(simulationSteps[0]));
      } else {
        dispatch(setCurrentConfig(null));
      }
    } else {
      setSteps([]);
      dispatch(setCurrentConfig(null));
    }
  }, [pda.inputString, pda, dispatch]);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      dispatch(setCurrentConfig(steps[currentStep + 1]));
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      dispatch(setCurrentConfig(steps[currentStep - 1]));
    }
  };

  if (!pda.inputString) {
    return (
      <div className="bg-gray-800 rounded p-6 w-full max-w-xl text-center text-gray-400">
        Enter an input string to simulate.
      </div>
    );
  }

  if (steps.length === 0) {
    return (
      <div className="bg-gray-800 rounded p-6 w-full max-w-xl text-center text-red-400">
        String rejected or invalid PDA configuration.
      </div>
    );
  }

  const currentConfig = steps[currentStep];

  return (
    <div className="bg-gray-800 rounded p-6 w-full max-w-xl text-white">
      <h2 className="text-3xl mb-4 font-semibold">Simulation</h2>
      <p>
        Step {currentStep + 1} of {steps.length}
      </p>
      <div className="my-4 p-4 bg-gray-700 rounded font-mono">
        <p>Current State: {currentConfig.state}</p>
        <p>Unread Input: {currentConfig.unreadInput}</p>
        <p>Stack Content: {currentConfig.stack.join('')}</p>
      </div>
      
       <div className="mb-6 h-96">
      <ThreeDPDAView states={pda.states} transitions={pda.transitions} />
    </div>
      <div className="flex justify-between">
        <button
          onClick={prevStep}
          disabled={currentStep === 0}
          className="bg-blue-600 p-2 rounded disabled:bg-gray-600"
        >
          Previous
        </button>
        <button
          onClick={nextStep}
          disabled={currentStep === steps.length - 1}
          className="bg-blue-600 p-2 rounded disabled:bg-gray-600"
        >
          Next
        </button>
      </div>
    </div>
  );
}
