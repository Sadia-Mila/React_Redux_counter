
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from '/src/feature/counter/counterSlice'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  

  return (
   <>
   <div>
      <div className={"flex justify-center items-center h-[100vh] gap-x-10"}>
        <button className={"py-2 px-4 bg-violet-500 rounded-sm text-white"}
          aria-label="Increment value"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>
        <span className={"text-3xl font-bold text-red-500"}>{count}</span>
        <button className={"py-2 px-4 bg-teal-500 rounded-sm text-white"}
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>
      </div>
    </div>

   </>
  )
}

export default App
