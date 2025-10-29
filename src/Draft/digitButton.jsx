import { ACTIONS } from "./ACTIONS.JS";

export default function DigitButton({ digit, dispatch , className}) {
  return (
        <button className={className} onClick={() => dispatch({ type: ACTIONS.ADD, payload: { digit } })}>
        {digit}
        </button>
  )
}
 