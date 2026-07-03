import { Edit, Trash } from "lucide-react";
import { useNavigate } from "react-router";

const Card = ({ title, detail, onDelete,id }) => {
  const navigate = useNavigate("")
  return (
    <div className="flex flex-col justify-between items-start py-6 px-2.5  bg-[#FFFFFF] shadow-2xl rounded-xl h-70">
      <h1 className="text-2xl text-[#111827]">{title}</h1>
    
      <p className="text-[#6B7280]">{detail}</p>
      <div className="border  border-t-[#E5E7EB]"></div>
      <div className="flex self-end gap-5 ">
        <Edit className="text-[#2563EB]" onClick={() => navigate(`/note/${id}`)} />
        <Trash className="text-[#EF4444]" onClick={() => onDelete(id)}/>
      </div>
    </div>
  );
};

export default Card;
