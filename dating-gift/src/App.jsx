import { useEffect, useState } from "react";
import searchGif from "./assets/img/textGif.gif";
import Typewriter from "./Typewritter";

function App() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <>
      <header className="pb-24">
        <div className="flex justify-center">
          <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md border border-white/30 shadow-lg rounded-2xl w-[75%] md:w-[50%] py-2 z-50">
            <div className="flex justify-evenly text-center text-sm md:text-2xl SFMed text-white">
              <a
                href="#inicio"
                className="transition easy-in-out hover:text-pink-400"
              >
                Inicio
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
      </header>

      <body className="bg-black text-white">
        <section id="inicio">
          <div className="pt-24 mt-6 flex justify-center">
            <h1 className="md:text-[3vw] text-3xl pb-6 SFBold border-b">
              O presente <span className="text-pink-600">PERFEITO</span>
              <br /> para o seu amor.
            </h1>
            <div className="SFBold md:text-[2vw] pl-5">
              <div className="flex">
                <i class="bi bi-check-square  text-pink-600 mr-5"></i>
                <p
                  className={`transition-opacity duration-2000 delay-200 ${
                    show ? "opacity-100" : "opacity-0"
                  }`}
                >
                  Criativo
                </p>
              </div>
              <div className="flex">
                <i class="bi bi-check-square text-pink-600 mr-5"></i>
                <p
                  className={`transition-opacity duration-2000 delay-500 ${
                    show ? "opacity-100" : "opacity-0"
                  }`}
                >
                  Bonito
                </p>
              </div>
              <div className="flex">
                <i class="bi bi-check-square text-pink-600 mr-5"></i>
                <p
                  className={`transition-opacity duration-2000 delay-700 ${
                    show ? "opacity-100" : "opacity-0"
                  }`}
                >
                  Barato
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className="flex w[50%] justify-center py-6">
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
        <div className="flex justify-center pt-7">
          <div className="flex w-[40%]">
            <p className="SFBold text-[1.5vw]">
              Já pensou em surpreender seu amor com um presente digital único?
              Crie um site personalizado do relacionamento de vocês, cheio de
              fotos, memórias e carinho em cada detalhe.{" "}
            </p>
          </div>
          <div className="flex w-[30%] bg-gray-900 rounded-l-3xl rounded-tr-3xl p-4">
            <p className="SFThin text-2xl">
              "O presente mais precioso que você pode dar a alguém é o seu tempo
              e atenção.” <br />
              <br /> - (Autor desconhecido)
            </p>
          </div>
        </div>

        <section id="modelos">
          <div className="flex justify-center pt-[10%]">
            <div className="pb-6">
              <Typewriter />
            </div>
          </div>
          <div className="flex px-6 justify-evenly">
            <div className="flex flex-col items-center w-[20%]">
              <div className="bg-gray-700 w-[20vw] h-[80vh] max-w-[600px] max-h-[800px] flex items-center justify-center rounded-xl">
                <p className="text-white">Placeholder</p>
              </div>
              <p className="my-2 text-lg SFMed text-center text-white">
                Tema Hello Kitty
              </p>
              <p className="SFReg text-center">
                Um tema delicado, inspirado na Hello Kitty, perfeito para
                declarar seu amor de forma fofa e charmosa.
              </p>
            </div>

            <div className="flex flex-col items-center w-[20%]">
              <div className="bg-gray-700 w-[20vw] h-[80vh] max-w-[600px] max-h-[800px] flex items-center justify-center rounded-xl">
                <p className="text-white">Placeholder</p>
              </div>
              <p className="my-2 text-lg SFMed text-center text-white">
                Tema Padrão
              </p>
              <p className="SFReg text-center">
                Clássico e romântico, com corações e formas clean para celebrar
                o amor de maneira elegante.
              </p>
            </div>

            <div className="flex flex-col items-center w-[20%]">
              <div className="bg-gray-700 w-[20vw] h-[80vh] max-w-[600px] max-h-[800px] flex items-center justify-center rounded-xl">
                <p className="text-white">Placeholder</p>
              </div>
              <p className="mt-2 text-lg SFMed text-center text-white">
                Tema Minecraft
              </p>
              <p className="SFReg text-center">
                Um tema em blocos pixelados, perfeito para casais que
                compartilham aventuras dentro e fora do mundo do Minecraft.
              </p>
            </div>
          </div>
          <div className="flex justify-center py-5">
            <button
              onClick="#"
              className="SFReg p-3 rounded-2xl border border-pink-600 transition ease-in-out duration-200 hover:cursor-pointer hover:-translate-y-1 hover:scale-110"
            >
              Explorar mais temas <i class="bi bi-arrow-right-short"></i>
            </button>
          </div>
        </section>
        <section id="precos" className="pb-20">
          <div className="pt-10 pb-3 flex justify-center">
            <h1 className="SFBold text-5xl text-center z-10">Preços</h1>
          </div>
          <div className="flex justify-center">
            <div className=" w-[15%] border-t border-pink-600"></div>
          </div>
          <div className="pt-10 flex px-[15%] justify-evenly">
            <div className="flex flex-col items-center w-[20%]">
              <div className="border-1 border-pink-600 w-[20vw] h-[40vh] max-w-[330px] max-h-[370px] flex justify-center rounded-xl">
                <div className="w-[100%] h-[100%]">
                  <div className="h-[25%] items-center flex justify-center">
                    <p className="text-center border-b border-dotted SFReg w-full pb-4">
                      Plano Econômico
                    </p>
                  </div>
                  <div className="h-[25%]">
                    <div className="text-4xl SFBold py-5 flex w-[100%]">
                      <div className="w-[50%] flex justify-start items-center pl-[10%]">
                        <p>R$19,90</p>
                      </div>
                      <div className="w-[50%] flex justify-end pr-[10%]">
                        <i class="bi bi-tag-fill text-6xl text-pink-500"></i>
                      </div>
                    </div>
                  </div>
                  <div className="h-[25%]">
                    <div className="p-3 SFMed text-sm">
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Acesso por 1 semana</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Opção de editar</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Todos temas liberados</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-x-circle-fill pr-4"></i>
                        <p>Todos módulos liberados</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-[25%]">
                    <div className="flex justify-center py-[10%]">
                      <button
                        onClick="#"
                        className="border-1 rounded-xl p-2 SFReg hover:cursor-pointer hover:border-pink-600 transition ease-in-out"
                      >
                        Escolher plano
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center w-[20%]">
              <div className="border-1 border-pink-600 w-[20vw] h-[40vh] max-w-[330px] max-h-[370px] flex justify-center rounded-xl">
                <div className="w-[100%] h-[100%]">
                  <div className="h-[25%] items-center flex justify-center">
                    <p className="text-center border-b border-dotted SFReg w-full pb-4">
                      Plano Padrão
                    </p>
                  </div>
                  <div className="h-[25%]">
                    <div className="text-4xl SFBold py-5 flex w-[100%]">
                      <div className="w-[50%] flex justify-start items-center pl-[10%]">
                        <p>R$29,90</p>
                      </div>
                      <div className="w-[50%] flex justify-end pr-[10%]">
                        <i class="bi bi-fire text-6xl text-pink-500"></i>
                      </div>
                    </div>
                  </div>
                  <div className="h-[25%]">
                    <div className="p-3 SFMed text-sm">
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Acesso por 1 ano</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Opção de editar</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Todos temas liberados</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Todos módulos liberados</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-[25%]">
                    <div className="flex justify-center py-[10%]">
                      <button
                        onClick="#"
                        className="border-1 rounded-xl p-2 SFReg hover:cursor-pointer hover:border-pink-600 transition ease-in-out"
                      >
                        Escolher plano
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center w-[20%]">
              <div className="border-1 border-pink-600 w-[20vw] h-[40vh] max-w-[330px] max-h-[370px] flex justify-center rounded-xl">
                <div className="w-[100%] h-[100%]">
                  <div className="h-[25%] items-center flex justify-center">
                    <p className="text-center border-b border-dotted SFReg w-full pb-4">
                      Plano Vitalício
                    </p>
                  </div>
                  <div className="h-[25%]">
                    <div className="text-4xl SFBold py-5 flex w-[100%]">
                      <div className="w-[50%] flex justify-start items-center pl-[10%]">
                        <p>R$49,90</p>
                      </div>
                      <div className="w-[50%] flex justify-end pr-[10%]">
                        <i class="bi bi-calendar-heart-fill text-6xl text-pink-500"></i>
                      </div>
                    </div>
                  </div>
                  <div className="h-[25%]">
                    <div className="p-3 SFMed text-sm">
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Acesso vitalício</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Opção de editar</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Todos temas liberados</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Todos módulos liberados</p>
                      </div>
                      <div className="flex">
                        <i class="bi bi-check-circle-fill pr-4"></i>
                        <p>Personalizações especiais</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-[25%]">
                    <div className="flex justify-center py-[10%]">
                      <button
                        onClick="#"
                        className="border-1 rounded-xl p-2 SFReg hover:cursor-pointer hover:border-pink-600 transition ease-in-out"
                      >
                        Escolher plano
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </body>
    </>
  );
}

export default App;
