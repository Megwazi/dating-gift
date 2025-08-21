import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <header className="pb-24">
        <div className="flex justify-center">
          <div className="fixed glass my-4 w-[75%] md:w-[50%] rounded-2xl py-2">
            <div className="flex justify-evenly text-center text-sm md:text-2xl SFMed text-white">
              <p>Inicio</p>
              <p>Modelos</p>
              <p>Preços</p>
            </div>
          </div>
        </div>
      </header>
      <body className="bg-black text-white">
        <div className="md:p-24 mx-[10%] mt-6 flex">
          <div className=" w-[50%]">
            <h1 className="md:text-[3vw] text-3xl SFBold">
              O presente <span className="text-pink-600">PERFEITO</span>
              <br /> para o seu amor.
            </h1>
          </div>
          <div className="SFBold md:text-[3vh]">
            <div className="flex">
              <i class="bi bi-check-square  text-pink-600 mr-5"></i>
              <p>Simples</p>
            </div>
            <div className="flex">
              <i class="bi bi-check-square text-pink-600 mr-5"></i>
              <p>Bonito</p>
            </div>
            <div className="flex">
              <i class="bi bi-check-square text-pink-600 mr-5"></i>
              <p>Barato</p>
            </div>
          </div>
        </div>
      </body>
    </>
  );
}

export default App;
