const NewCard = (props) => {
  return (
    <div className="px-[5vw]">
      <div className="relative border-2 rounded-2xl border-pink-600">
        <div className="text-center py-[1vh] border-b-1 border-dotted">
          <p className="text-base SFReg">{props.titulo}</p>
        </div>
        <div className="flex gap-[25%] justify-center h-[10vh] items-center">
          <p className="text-[10vw] lg:text-4xl SFBold">R${props.valor}</p>

          <p className="text-[10vw] lg:text-4xl">
            <i className={props.icone}></i>
          </p>
        </div>
        <div className="px-10 SFMed">
          <div className="flex gap-3">
            <i class="bi bi-check-circle text-pink-500"></i>
            <p>{props.desc1}</p>
          </div>
          <div className="flex gap-3">
            <i class="bi bi-check-circle text-pink-500"></i>
            <p>{props.desc2}</p>
          </div>
          <div className="flex gap-3">
            <i className="bi bi-check-circle text-pink-500"></i>
            <p>{props.desc3}</p>
          </div>
          <div className="flex gap-3">
            <i className={`${props.iconOp1} text-pink-500`}></i>
            <p>{props.desc4}</p>
          </div>
          <div className="flex gap-3">
            <i className={`${props.iconOp2} text-pink-500`}></i>
            <p>{props.desc5}</p>
          </div>
        </div>
        <div className="flex justify-center items-center py-5">
          <div className="w-[50%] h-[5vh] ">
            <button
              onClick="#"
              className="border-1 rounded-xl h-full w-full SFReg text-[100%] hover:cursor-pointer hover:border-pink-600 transition ease-in-out"
            >
              Escolher Plano
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewCard;
