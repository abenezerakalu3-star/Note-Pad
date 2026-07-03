import axios from "axios";
import { Send } from "lucide-react"
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router"

const NoteDetail = () => {
  const navigate =  useNavigate()
 const [note,setNote] = useState({
    title:"",
    detail:""
  })
  const {id} = useParams()
  

  const fetchNote = async () => {
    try {
     
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/${id}`);
      // console.log(res.data);
      
      setNote(() => ({
        title:res.data.data.title,
        detail:res.data.data.detail

      }))

    } catch (error) {
      toast.error(error.message);
    } 
  };
  const updateNote = async(e) => {
    e.preventDefault()
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/${id}`, note)
      toast.success("Note update successfully")
      navigate("/")
    } catch (error) {
      toast.error(error.message);
    }
  }
  useEffect(() => {fetchNote()}, [])
 
  const onChange = (e) => {
    const {name,value} = e.target
    setNote((prev) => ({
      ...prev,
      [name]:value
    }))
  }
  return (
    <div className="flex flex-col  gap-5 items-center justify-center bg-[#F8FAFC] min-h-screen">
      <form className="flex flex-col  gap-5 items-center justify-center bg-[#f8fafce6]  "
      onSubmit={updateNote}
      >
        <h1 className="text-4xl font-bold ">Note Detail</h1>
        <label
          htmlFor="title"
          className="text-xl text-gray-600 font-bold self-start"
        >
          Title
        </label>
        <input
          type="text"
          placeholder="Enter your title"
          className=" px-7 py-2 border-2 border-gray-300 rounded-2xl focus:outline-[text-[#2563EB]]"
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
          className=" px-7 py-9  border-2 border-gray-300 rounded-2xl focus:outline-[text-[#2563EB]]"
          placeholder="Enter note detail"
          value={note.detail}
          name="detail"
          onChange={onChange}
        ></textarea>

        <button className="flex items-center justify-center px-8 py-3 rounded-2xl bg-[#2563EB] text-white gap-5 self-start"
        type="submit"
        >
          <Send /> update
        </button>
      </form>
    </div>
  )
}

export default NoteDetail