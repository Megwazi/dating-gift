import HeaderItems from "./HeaderItems";
import { Link } from "react-router-dom";

function Temas() {
  return (
    <>
      <header>
        <HeaderItems />
      </header>

      <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl SFBold mb-6">Página de Temas</h1>
        <p className="SFReg">
          Aqui você pode explorar todos os temas disponíveis.
        </p>
        <div className="flex justify-center py-5">
          <Link
            to="/"
            className="SFReg p-3 rounded-2xl border border-pink-600 transition ease-in-out duration-200 hover:cursor-pointer hover:-translate-y-1 hover:scale-110"
          >
            Voltar ao início <i className="bi bi-arrow-right-short"></i>
          </Link>
        </div>
        <Link
          to="/create"
          className="SFReg p-3 rounded-2xl border border-pink-600 transition ease-in-out duration-200 hover:cursor-pointer hover:-translate-y-1 hover:scale-110"
        >
          debug <i className="bi bi-arrow-right-short"></i>
        </Link>
        <Link
          to="/pixel"
          className="SFReg p-3 rounded-2xl border border-pink-600 transition ease-in-out duration-200 hover:cursor-pointer hover:-translate-y-1 hover:scale-110"
        >
          debug <i className="bi bi-arrow-right-short"></i>
        </Link>
      </div>
    </>
  );
}

export default Temas;
