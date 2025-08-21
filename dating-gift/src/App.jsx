import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <body>
        <div className="flex justify-center">
          <div className="bg-amber-200 mt-4 w-[75%] md:w-[50%] rounded-2xl py-2">
            <div className="flex justify-evenly text-center text-sm md:text-2xl">
              <p>Inicio</p>
              <p>Modelos</p>
              <p>Preços</p>
            </div>
          </div>
        </div>
      </body>
    </>
  );
}

export default App;
