import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Typewriter from "./Typewritter";
import HeaderItems from "./HeaderItems";
import NewCard from "./Cards";
import model1 from "./assets/img/model1.png";
import model2 from "./assets/img/model2.png";
import model3 from "./assets/img/model3.png";

function LandingPage() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <>
      <header className="pb-14">
        <HeaderItems />
      </header>

      <body className="bg-black text-white">
        <section id="inicio">
          <div className="md:pt-24 mt-6 flex justify-center">
            <h1 className="md:text-[3vw] text-2xl pb-6 SFBold border-b">
              O presente <span className="text-pink-600">PERFEITO</span>
              <br /> para o seu amor.
            </h1>
            <div className="SFBold md:text-[2vw] pl-5">
              <div className="flex">
                <i class="bi bi-check-square text-pink-600 mr-5"></i>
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

        <div className="flex w[50%] justify-center py-6 md:text-base text-xs">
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

        <div className="flex flex-col pt-7 text-[3vw] md:text-[1.8vw] md:px-[10%] lg:text-[1vw] lg:px-[25%]">
          <div className="px-3 pb-3">
            <p className="SFReg ml-auto self-end text-right w-[70%] md:w-fit px-4 bg-[#1D89FE] rounded-tr-3xl rounded-l-3xl py-2">
              Já pensou em surpreender seu amor com um presente digital único?
            </p>
          </div>
          <div className="px-3 pb-3">
            <p className="SFReg self-start text-left w-[80%] md:w-fit px-4 bg-[#26252A] rounded-tl-3xl rounded-r-3xl py-2">
              Já, mas não tenho conhecimento nenhum com <b>programação</b>.
            </p>
          </div>
          <div className="px-3 pb-3">
            <p className="SFReg ml-auto self-end text-right w-[70%] md:w-fit px-4 bg-[#1D89FE] rounded-tr-3xl rounded-l-3xl py-2">
              Crie um site personalizado do relacionamento de vocês, é fácil,
              rápido e ultra personalizável.
            </p>
          </div>
          <div className="px-3">
            <p className="SFReg self-start text-left w-fit px-4 bg-[#26252A] rounded-tl-3xl rounded-r-3xl py-2">
              E como faço isso?
            </p>
          </div>
        </div>

        <div className="flex justify-center py-5">
          <div className=" w-[90%] border-t border-pink-600"></div>
        </div>

        <div className="px-[10%] md:px-[20%] SFMed">
          <div className="grid grid-cols-[auto,1fr] gap-y-4 items-center">
            <i className="bi bi-1-square text-3xl md:text-4xl lg:text-5xl text-pink-600"></i>
            <p className="lg:text-2xl text-nowrap">Escolha um dos modelos</p>

            <div className="col-span-2 flex justify-center">
              <i className="bi bi-arrow-down"></i>
            </div>

            <i className="bi bi-2-square text-3xl md:text-4xl lg:text-5xl text-pink-600"></i>
            <p className="lg:text-2xl text-nowrap">Escolha um dos planos</p>

            <div className="col-span-2 flex justify-center">
              <i className="bi bi-arrow-down"></i>
            </div>

            <i className="bi bi-3-square text-3xl md:text-4xl lg:text-5xl text-pink-600"></i>
            <p className="lg:text-2xl text-nowrap">
              Personalize do <b>seu</b> jeito
            </p>

            <div className="col-span-2 flex justify-center">
              <i className="bi bi-arrow-down"></i>
            </div>

            <i className="bi bi-4-square text-3xl md:text-4xl lg:text-5xl text-pink-600"></i>
            <p className="lg:text-2xl text-nowrap">Receba o link pelo e-mail</p>
          </div>
        </div>

        <section id="modelos">
          <div className="flex justify-center pt-[10%]">
            <div className="pb-6">
              <Typewriter />
            </div>
          </div>
          <div className="px-6">
            {/* Wrapper */}
            <div className="flex md:justify-evenly md:flex-row flex-nowrap overflow-x-auto gap-6 snap-x snap-mandatory">
              {/* Card 1 */}
              <div className="flex-shrink-0 flex flex-col items-center w-[80vw] md:w-[20%] snap-center">
                <div className="flex items-center justify-center rounded-xl overflow-hidden">
                  <img
                    src={model1}
                    alt="Tema Hello Kitty"
                    className="max-w-full h-auto"
                  />
                </div>
                <p className="my-2 text-lg SFMed text-center text-white">
                  Tema Fofo
                </p>
                <p className="SFReg text-center">
                  Um tema delicado, inspirado na Hello Kitty, perfeito para
                  declarar seu amor de forma fofa e charmosa.
                </p>
              </div>

              {/* Card 2 */}
              <div className="flex-shrink-0 flex flex-col items-center w-[80vw] md:w-[20%] snap-center">
                <div className="flex items-center justify-center rounded-xl overflow-hidden">
                  <img
                    src={model2}
                    alt="Tema 2"
                    className="max-w-full h-auto"
                  />
                </div>
                <p className="my-2 text-lg SFMed text-center text-white">
                  Tema Padrão
                </p>
                <p className="SFReg text-center">
                  Clássico e romântico, com corações e formas clean para
                  celebrar o amor de maneira elegante.
                </p>
              </div>

              {/* Card 3 */}
              <div className="flex-shrink-0 flex flex-col items-center w-[80vw] md:w-[20%] snap-center">
                <div className="flex items-center justify-center rounded-xl overflow-hidden">
                  <img
                    src={model3}
                    alt="Tema 3"
                    className="max-w-full h-auto"
                  />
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
          </div>
          <div className="flex justify-center py-5">
            <Link
              to="/temas"
              className="SFReg p-3 rounded-2xl border border-pink-600 transition ease-in-out duration-200 hover:cursor-pointer hover:-translate-y-1 hover:scale-110"
            >
              Explorar mais temas <i className="bi bi-arrow-right-short"></i>
            </Link>
          </div>
        </section>
        <section id="precos" className="pb-20">
          <div className="pt-10 pb-3 flex justify-center">
            <h1 className="SFBold text-5xl text-center z-10">Preços</h1>
          </div>
          <div className="flex justify-center">
            <div className=" w-[15%] border-t border-pink-600"></div>
          </div>
          <div className="pt-6 md:flex md:justify-center">
            {/*
            bi bi-check-circle = Positivo
            bi bi-x-circle = Negativo
            */}
            <div className="pb-5">
              <NewCard
                titulo="Plano Econômico"
                valor="19,90"
                icone="bi bi-tag-fill"
                desc1="Acesso por 1 semana"
                desc2="Opção de editar"
                desc3="Todos modelos liberados"
                iconOp1="bi bi-x-circle"
                desc4="Todos módulos liberados"
                iconOp2=""
                desc5=""
              />
            </div>
            <div className="pb-5">
              <NewCard
                titulo="Plano Padrão"
                valor="29,90"
                icone="bi bi-fire"
                desc1="Acesso por 3 meses"
                desc2="Opção de editar"
                desc3="Todos modelos liberados"
                iconOp1="bi bi-check-circle"
                desc4="Todos módulos liberados"
                iconOp2=""
                desc5=""
              />
            </div>
          </div>
          <div className="md:justify-center md:flex">
            <div className="pb-5">
              <NewCard
                titulo="Plano Vitalício"
                valor="49,90"
                icone="bi bi-arrow-through-heart-fill"
                desc1="Acesso vitalício"
                desc2="Opção de editar"
                desc3="Todos modelos liberados"
                iconOp1="bi bi-check-circle"
                desc4="Todos módulos liberados"
                iconOp2="bi bi-check-circle"
                desc5="Mais opções de personalização"
              />
            </div>
          </div>
        </section>
      </body>
    </>
  );
}

export default LandingPage;
