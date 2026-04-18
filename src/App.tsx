import { useState } from "react";

function App() {
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    setClickCount(clickCount + 1);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900">
      <h1 className="text-4xl font-bold text-green-400 mb-6">
        Hola mundo 🥵🌡️😊😂😈
      </h1>
      <img 
        src="/public/rick-and-morty.png" 
        alt="Rick and Morty"
        className="w-80 rounded-lg shadow-2xl border-4 border-green-400"
      />
      <button 
        onClick={handleClick} 
        className="mt-6 px-4 py-2 bg-green-500 text-white font-bold rounded hover:bg-green-600">
        Click si eres bueno
      </button>
      <p className="text-white mt-4">Has hecho clic {clickCount} veces</p>
    </div>
  );
}

export default App;