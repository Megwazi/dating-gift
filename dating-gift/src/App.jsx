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

      <body className="bg-black text-white mx-[15%]">
        <div className="pt-24 mt-6 flex">
          <div className=" w-[50%]">
            <h1 className="md:text-[3vw] text-3xl pb-6 SFBold border-b">
              O presente <span className="text-pink-600">PERFEITO</span>
              <br /> para o seu amor.
            </h1>
          </div>
          <div className="SFBold md:text-[2vw] pl-5">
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
        <div className="w-[50%] flex text-[1vw]">
          <p className="SFReg">Compatível com </p>
          <div className="flex ml-2">
            <div className="relative flex group">
              <i class="bi bi-browser-chrome pr-2"></i>
              <span className="tooltip-balao">Chrome</span>
            </div>
            <div className="relative flex group">
              <i class="bi bi-browser-safari pr-2"></i>
              <span className="tooltip-balao">Safari</span>
            </div>
            <div className="relative flex group">
              <i class="bi bi-browser-edge pr-2"></i>
              <span className="tooltip-balao">Edge</span>
            </div>
            <div className="relative flex group">
              <i class="bi bi-browser-firefox"></i>
              <span className="tooltip-balao">Firefox</span>
            </div>
          </div>
        </div>
      </body>
    </>
  );
}

export default App;
