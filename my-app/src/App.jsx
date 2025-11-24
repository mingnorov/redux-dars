import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem, reset } from "./features/CartSlice";

const App = () => {
 const { count, total } = useSelector(state => state.cart);
 const dispatch = useDispatch();

 return (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-400 to-lime-500 text-white">
  <h1 className="text-4xl font-bold mb-4">🛒 Cart App</h1>
  <p className="text-2xl">Товаров: {count}</p>
  <p className="text-xl mb-6">Сумма: ${total}</p>
  <div className="flex gap-3">
    <button onClick={() => dispatch(addItem())} className="bg-white text-green-700 px-4 py-2 rounded-xl">
      Добавить
    </button>
    <button onClick={() => dispatch(removeItem())} className="bg-yellow-300 text-black px-4 py-2 rounded-xl">
      Удалить
    </button>
    <button onClick={() => dispatch(reset())} className="bg-red-500 px-4 py-2 rounded-xl">
      Сброс
    </button>
  </div>
</div>
 );
 
};

export default App;