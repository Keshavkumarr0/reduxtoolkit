import React, { useState } from "react";
import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, incrementByAmount } from "./features/counter/CounterSlice";

const App = () => {
  const [amount, setAmount] = useState(0);

  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  function handleIncrement() {
    dispatch(increment());
  }
  function handleDecrement() {
    dispatch(decrement());
  }
  function handleIncAmountClick() {
    dispatch(incrementByAmount(amount));
  }

  return (
    <div className="container">
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>

      <p>Count: {count}</p>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))} 
      />

      <button onClick={handleIncAmountClick}>Increment by amount</button>
    </div>
  );
};

export default App;
