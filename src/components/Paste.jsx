import { Calendar, Copy, Eye, PencilLine, Trash2 } from "lucide-react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromPastes } from "../feature/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function Paste() {
  const [searchTerm, setSearchTerm] = useState("");

  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  function handleShare(paste) {
    const link = `${window.location.origin}/?pastId=${paste.id}`;
    if (navigator.share) {
      navigator.share({
        title: paste.title,
        text: "check out this paste",
        url: link,
      });
    } else {
      alert("Share not supported. copy the link manually.");
    }
  }
  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-3">
        {/* Search */}
        <div className="w-full flex gap-3 px-4 py-2  rounded-[0.3rem] border border-[rgba(128,121,121,0.3)]  mt-6">
          <input
            className="p-2 bg-gray-200 rounded-lg w-[600px] mt-5 mb-4"
            type="search"
            placeholder="Search here.."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-col border border-[rgba(128,121,121,0.3)] py-4 rounded-[0.4rem]">
          <h2 className="px-4 text-4xl font-bold border-b border-[rgba(128,121,121,0.3)] pb-4">
            All Pastes
          </h2>
          <div className="w-full px-4 pt-4 flex flex-col gap-y-5">
            {filteredData.length > 0 &&
              filteredData.map((paste) => (
                <div
                  key={paste.id}
                  className="border border-[rgba(128,121,121,0.3)] w-full gap-y-6 justify-between flex flex-col sm:flex-row p-4 rounded-[0.3rem]"
                >
                  <div className="w-[50%] flex flex-col space-y-3">
                    <p className="text-4xl font-semibold ">{paste?.title}</p>
                    <p className="text-sm font-normal line-clamp-3 max-w-[80%] text-[#707070]">
                      {paste?.content}
                    </p>
                  </div>
                  <div className="flex flex-col gap-y-4 sm:items-end">
                    <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                      <button className="p-2 rounded-[0.2rem] bg-white border border-[#c7c7c7]  hover:bg-transparent group hover:border-blue-500">
                        <Link
                          to={{
                            pathname: "/",
                            search: `?pasteId=${paste?.id}`,
                          }}
                        >
                          <PencilLine
                            className="text-black group-hover:text-blue-500"
                            size={20}
                          />
                        </Link>
                      </button>
                      <button className="p-2 rounded-[0.2rem] bg-white border border-[#c7c7c7]  hover:bg-transparent group hover:border-pink-500">
                        <Link
                          to={{
                            pathname: `/pastes/${paste?.id}`,
                          }}
                        >
                          <Eye
                            className="text-black group-hover:text-orange-500"
                            size={20}
                          />
                        </Link>
                      </button>
                      <button
                        className="p-2 rounded-[0.2rem] bg-white border border-[#c7c7c7]  hover:bg-transparent group hover:border-pink-500"
                        onClick={() => dispatch(removeFromPastes(paste.id))}
                      >
                        <Trash2
                          className="text-black group-hover:text-pink-500"
                          size={20}
                        />
                      </button>
                      <button
                        className="p-2 rounded-[0.2rem] bg-white border border-[#c7c7c7]  hover:bg-transparent group hover:border-green-500"
                        onClick={() => {
                          navigator.clipboard.writeText(paste.content);
                          toast.success("copied to clipboard");
                        }}
                      >
                        <Copy
                          className="text-black group-hover:text-green-500"
                          size={20}
                        />
                      </button>
                      <button
                        className="p-2 rounded-[0.2rem] bg-white border border-[#c7c7c7]  hover:bg-transparent group hover:border-green-500"
                        onClick={() => handleShare(paste)}
                      >
                        share
                      </button>
                    </div>
                    <div className="gap-x-2 flex ">
                      <Calendar className="text-black" size={20} />
                      {paste?.createdAt}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Paste;