import { useSearchParams } from "react-router-dom";


function Taskpage() {

  const [searchParams] = useSearchParams();

  const title = searchParams.get("title")
  const description = searchParams.get("description")
  return (
    <div className="w-screen h-screen bg-slate-500 p-0" >
        <div className="w-screen h-screen bg-slate-700 justify-center p-10" >
                <div className="">
                  <h1 className="text-3xl text-slate-100 font-bold text-center mb-5">Detalhes da Tarefa</h1>   
                </div>
                <div>
                    <h2 className="text-2xl text-slate-100 font-bold mb-5">Título: {title}</h2>
                    <p className="text-2x3 text-slate-100 font-bold mb-5">Descrição: {description}</p>
                </div>
                <div>
                    <h3 className="text-slate-100 font-bold mb-5">Status: {searchParams.get("status") || "Não definido"}</h3>
                </div>
                <div className="flex justify-center">
                    <button onClick={() => window.history.back()} className="bg-slate-400 text-white p-2 rounded-md ">Voltar</button>
                </div>
        </div>
    </div>
  );
}

export default Taskpage;