import { useEffect, useState } from "react";

function Intro({ onFinish }) {
  const [show, setShow] = useState(false); // controla texto
  const [bgWhite, setBgWhite] = useState(false); // controla bg
  const [done, setDone] = useState(false); // controla remoção do DOM

  useEffect(() => {
    setShow(true);

    const timer = setTimeout(() => {
      setShow(false);
      setBgWhite(true);

      // espera a transição de fade-out terminar (1s)
      setTimeout(() => {
        setDone(true);
        if (onFinish) onFinish();
      }, 1000);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (done) return null; // remove do DOM

  return (
    <div
      className={`min-h-screen flex items-center justify-center text-white transition-colors duration-1000 ${
        bgWhite ? "bg-white text-black" : "bg-black"
      }`}
    >
      <div
        className={`SFReg transition-opacity duration-1000 ${
          show ? "opacity-100" : "opacity-0"
        } w-[375px] max-w-full p-6 rounded-2xl text-center`}
      >
        <h1 className="text-4xl SFBold mb-6">Página de Criação</h1>
        <p>Bem-vindo(a) ao painel de personalização.</p>
      </div>
    </div>
  );
}

export default Intro;
