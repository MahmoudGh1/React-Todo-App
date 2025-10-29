import { useReducer } from 'react'
import DigitButton from './digitButton'
import OperationButton from './OperationButton'
import { ACTIONS } from "./ACTIONS.JS";



function Reducer(state, { type, payload }){
  switch(type){
    case ACTIONS.ADD:
      return {
        ...state,
        currentOperand: `${state.currentOperand || ""}${payload.digit}`
      }
    default:
      return state
  }
}

export default function App(){
  const [{currentOperand, previousOperand, operation}, dispatch] = useReducer(Reducer, {})  
  
  return (
    <>
      <div className="container-grid">
        <div className="output">
          <div className="previous-operand">{previousOperand} {operation}</div>
          <div className="current-operand">{currentOperand}</div>
        </div>
        <button className="span-two white-button">AC</button>
        <button className="white-button">DEL</button>
        <OperationButton Operation="÷" dispatch={dispatch} className="orange-button" />
        <DigitButton digit="1" dispatch={dispatch} className="gray-buttons" />
        <DigitButton digit="2" dispatch={dispatch} className="gray-buttons" />
        <DigitButton digit="3" dispatch={dispatch} className="gray-buttons" />
        <OperationButton Operation="x" dispatch={dispatch} className="orange-button" />
        <DigitButton digit="4" dispatch={dispatch} className="gray-buttons" />
        <DigitButton digit="5" dispatch={dispatch} className="gray-buttons" />
        <DigitButton digit="6" dispatch={dispatch} className="gray-buttons" />
        <OperationButton Operation="+" dispatch={dispatch} className="orange-button" />
        <DigitButton digit="7" dispatch={dispatch} className="gray-buttons" />
        <DigitButton digit="8" dispatch={dispatch} className="gray-buttons" />
        <DigitButton digit="9" dispatch={dispatch} className="gray-buttons" />
        <OperationButton Operation="-" dispatch={dispatch} className="orange-button" />
        <DigitButton digit="0" dispatch={dispatch} className="span-two gray-buttons" />
        <DigitButton digit="." dispatch={dispatch} className="gray-buttons" />
        <DigitButton digit="=" dispatch={dispatch} className="orange-button" />
      </div>
    </>
  )
}