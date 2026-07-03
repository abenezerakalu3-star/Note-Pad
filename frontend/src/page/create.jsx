import axios from "axios";
import { Send} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

const CreateNote = () => {
  const navigate =  useNavigate()
   const [note,setNote] = useState({
      title:"",
      detail:""
    })  
     const onChange = (e) => {
    const {name,value} = e.target
    setNote((prev) => ({
      ...prev,
      [name]:value
    }))
  }
    const createNote = async(e) => {
    e.preventDefault()
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}`, note)
      navigate("/")
    } catch (error) {
      toast.error(error.message);
    }
  }
  return (
    <div className="flex flex-col  gap-5 items-center justify-center bg-[#F8FAFC] min-h-screen">
      <form className="flex flex-col  gap-5 items-center justify-center bg-[#f8fafce6]  "
      onSubmit={createNote}
      >
        <h1 className="text-4xl font-bold ">Create Note</h1>
        <label
          htmlFor="title"
          className="text-xl text-gray-600 font-bold self-start"
        >
          Title
        </label>
        <input
          type="text"
          placeholder="Enter your title"
          className=" px-7 py-2 border border-2 border-gray-300 rounded-2xl focus:outline-[text-[#2563EB]]"
           value={note.title}
          name="title"
          onChange={onChange}
        />
        <label
          htmlFor="title"
          className="text-xl text-gray-600 font-bold self-start"
        >
          Detail
        </label>

        <textarea
          className=" px-7 py-9 border border-2 border-gray-300 rounded-2xl focus:outline-[text-[#2563EB]]"
          placeholder="Enter note detail"
           value={note.detail}
          name="detail"
          onChange={onChange}
        ></textarea>

        <button className="flex items-center justify-center px-8 py-3 rounded-2xl bg-[#2563EB] text-white gap-5 self-start"
        
        type="submit">
          <Send /> Submit
        </button>
      </form>
    </div>
  );
};

export default CreateNote;
