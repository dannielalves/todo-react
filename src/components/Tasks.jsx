import PropTypes from "prop-types";
import { HiChevronRight } from "react-icons/hi";
import { Trash } from 'lucide-react';
import { useNavigate } from "react-router-dom";

const Tasks = ({tasks, toggleTask, onDeleteTeskClick}) => {

  
  const navigate = useNavigate();

  function onSeeDetailsClick() {
    const query = new URLSearchParams();
    query.set('title', tasks.title)
    query.set('description', tasks.description)
    query.set('status', tasks.isCompleted ? 'Concluída' : 'Pendente')

    navigate(`/task?${query.toString()}`)
  }

  return (
    <>
      <ul className="space-y-4 px-4 py-2 bg-slate-200 shadow">
           <li className="flex gap-2">
            <button onClick={() => toggleTask(tasks.id)} className={`text-left bg-slate-400 w-full text-white p-2 rounded-md ${tasks.isCompleted && "line-through"}`} >
              {tasks.isCompleted ? "✅" : "❌"}   {tasks.title}
            </button>
            <button onClick={() => onSeeDetailsClick()} className="bg-slate-400 text-white p-2 rounded-md "><HiChevronRight /></button>
            <button onClickCapture={() => onDeleteTeskClick(tasks.id)} className="bg-slate-400 text-white p-2 rounded-md "><Trash /></button>
           </li>
      </ul>
      
    </>
  );
};

Tasks.propTypes = {
  tasks: PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string,
    isCompleted: PropTypes.bool,
  }),
};

export default Tasks;
