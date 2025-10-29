import { ACTIONS } from "./ACTIONS.JS";

export default function OperationButton({ Operation, dispatch , className}) {
  return (
        <button className={className} onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { Operation } })}>
        {Operation}
        </button>
  )
}
 