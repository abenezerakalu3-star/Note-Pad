import { useEffect, useState } from "react";
import Card from "../components/card";
import Navbar from "../components/Navbar";
import { Loader } from "lucide-react";
import { toast } from "react-hot-toast";
import axios from "axios";

const Home = () => {
  const [note, setNote] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchNote = async () => {
    try {
      setLoading(true);
      const res = await axios.get(import.meta.env.VITE_API_URL);
      setNote(res.data.data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  const deleteNote = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/${id}`);
      toast.success("Note deleted successfully");
      setNote((prev) => prev.filter((p) => p._id !== id));
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchNote();
  }, []);
  return (
    <div>
      <Navbar />
      <div className="grid grid-cols-4 max-sm:grid-cols-2 gap-5 justify-center pt-4 mx-4 bg-[#F8FAFC] h-screen">
        {loading ? (
          <Loader className="size-30 animate-spin flex item-center mx-auto min-h-screen" />
        ) : (
          note.map(({ title, detail, _id }) => {
            return (
              <Card
                title={title}
                detail={detail}
                id={_id}
                onDelete={deleteNote}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default Home;
