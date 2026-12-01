import { useSearchParams } from "react-router-dom";


function Taskpage() {

  const [searchParams] = useSearchParams();

  const title = searchParams.get("title")
  const description = searchParams.get("description")
  return (
    <div className="w-screen h-screen bg-slate-500 p-6" >
      <h1 className="text-3xl text-slate-100 font-bold text-center mb-5">
        {title}
      </h1> 
      <p className="text-center">{description}</p>
      <h2><a href="/">Voltar para Home</a></h2>
    </div>
  );
}

export default Taskpage;