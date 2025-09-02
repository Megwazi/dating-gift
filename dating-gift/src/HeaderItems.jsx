function HeaderItems() {
  return (
    <div className="flex justify-center">
      <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md border border-white/30 shadow-lg rounded-2xl w-[75%] md:w-[50%] py-2 z-50">
        <div className="flex justify-evenly text-center text-sm md:text-2xl SFMed text-white">
          <a
            href="#inicio"
            className="transition easy-in-out hover:text-pink-400"
          >
            Início
          </a>
          <a
            href="#modelos"
            className="transition easy-in-out hover:text-pink-400"
          >
            Modelos
          </a>
          <a
            href="#precos"
            className="transition easy-in-out hover:text-pink-400"
          >
            Preços
          </a>
        </div>
      </div>
    </div>
  );
}

export default HeaderItems;
