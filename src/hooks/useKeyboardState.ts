'use client';

import { useReducer, useMemo } from 'react';
import { KeyboardState, KeyboardAction, KanaRow } from '@/types/keyboard';
import { applyDakuten, applyHandakuten } from '@/lib/japanese';
import { getPredictions } from '@/lib/prediction';

const initialState: KeyboardState = {
  phase: 'idle',
  selectedRow: null,
  composedText: '',
  latentStartTime: null,
  cancelCount: 0,
  backspaceCount: 0,
};

function reducer(state: KeyboardState, action: KeyboardAction): KeyboardState {
  switch (action.type) {
    case 'SELECT_ROW':
      return {
        ...state,
        phase: 'rowSelected',
        selectedRow: action.row,
      };

    case 'SELECT_CHAR': {
      const char = action.char;
      let newText = state.composedText;

      if (char === '゛') {
        newText = applyDakuten(state.composedText);
      } else if (char === '゜') {
        newText = applyHandakuten(state.composedText);
      } else {
        newText = state.composedText + char;
      }

      return {
        ...state,
        phase: 'idle',
        selectedRow: null,
        composedText: newText,
        latentStartTime: null,
      };
    }

    case 'CANCEL':
      return {
        ...state,
        phase: 'idle',
        selectedRow: null,
        cancelCount: state.cancelCount + 1,
        latentStartTime: null,
      };

    case 'BACKSPACE': {
      const chars = [...state.composedText];
      chars.pop();
      return {
        ...state,
        composedText: chars.join(''),
        backspaceCount: state.backspaceCount + 1,
      };
    }

    case 'SELECT_PREDICTION': {
      if (state.latentStartTime !== null) {
        const latency = Date.now() - state.latentStartTime;
        console.log(`[RWD] Latent Time: ${latency}ms`);
      }
      return {
        ...state,
        phase: 'idle',
        selectedRow: null,
        composedText: action.prediction,
        latentStartTime: null,
      };
    }

    case 'CLEAR':
      return {
        ...state,
        composedText: '',
      };

    case 'SET_LATENT_START':
      return {
        ...state,
        latentStartTime: Date.now(),
      };

    default:
      return state;
  }
}

export function useKeyboardState() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const predictions = useMemo(
    () => getPredictions(state.composedText),
    [state.composedText],
  );

  const selectRow = (row: KanaRow) => {
    dispatch({ type: 'SELECT_ROW', row });
  };

  const selectChar = (char: string) => {
    dispatch({ type: 'SELECT_CHAR', char });
  };

  const cancel = () => {
    console.log(`[RWD] cancelCount: ${state.cancelCount + 1}`);
    dispatch({ type: 'CANCEL' });
  };

  const backspace = () => {
    console.log(`[RWD] backspaceCount: ${state.backspaceCount + 1}`);
    dispatch({ type: 'BACKSPACE' });
  };

  const selectPrediction = (prediction: string) => {
    dispatch({ type: 'SELECT_PREDICTION', prediction });
  };

  const clear = () => {
    dispatch({ type: 'CLEAR' });
  };

  const setLatentStart = () => {
    dispatch({ type: 'SET_LATENT_START' });
  };

  return {
    state,
    predictions,
    selectRow,
    selectChar,
    cancel,
    backspace,
    selectPrediction,
    clear,
    setLatentStart,
  };
}
