import { useState } from "react"
import { CalendarPlus } from 'lucide-react';

const AddTask = ({ondAddTaskSubmit}) => {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    // console.log(`${title} - ${description}`)


    return (
        <>
            <div className="space-y-4 px-4 py-2 bg-slate-200 shadow flex flex-col">
              <input minLength={3} maxLength={35} value={title} className="bg-amber-50 border border-slate-300 outline-slate-400 px-4 py-2 rounded-md" type="text" placeholder="Digite o título da tarefa [Máx. 35 caracteres]" onChange={(event)=> setTitle(event.target.value)}></input>
              <input minLength={3} maxLength={500} value={description} className="bg-amber-50 border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"type="text" placeholder="Digite a descrição da tarefa" onChange={(event) => setDescription(event.target.value)}></input>
              <button onClick={() => {
                //Verificar se o título e a descrição estão preenchidos
                if(!title.trim() || !description.trim()) {
                    setTitle("");
                    setDescription("")
                    return alert('Preencha o título e a descrição da tarefa')
                    
                };
                
                ondAddTaskSubmit(title, description);

                //limpar imputs    
                setTitle(""), setDescription("")}
            } 
                className="bg-slate-500 text-white px-4 py-2 rounded-m font-medium"><span className="justify-center flex item center gap-2">Adicionar <CalendarPlus/></span> </button>
            </div>
            <h1 className="text-3xl text-slate-100 font-bold text-center mb-5">Lista de Tarefas</h1>
        </>
    )
}

export default AddTask