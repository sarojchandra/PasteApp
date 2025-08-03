import { Copy, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  addToPastes,
  resetAllPastes,
  updateToPastes,
} from "../feature/pasteSlice";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

function Home() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  const createPasteHandler = () => {
    if (!title.trim() || !content.trim()) {
      toast.error("Please fill all field");
      return;
    }

    if (!pasteId && title) {
      dispatch(addToPastes({ title, content }));
    } else {
      dispatch(updateToPastes({ title, content }));
    }
    setTitle("");
    setContent("");
    setSearchParams({});
  };
  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p.id === pasteId);
      setTitle(paste.title);
      setContent(paste.content);
    }
  }, [pasteId]);
  return (
    <div className="w-full h-full py-10 max-w-[1100px] mx-auto px-5 lg:px-0 ">
      <div className="flex flex-col gap-y-5 items-start">
        <div className="mt-6 flex justify-between gap-5 w-[90%]">
          <input
            className={`${
              pasteId ? "w-[80%]" : "w-[85%]"
            } text-black border border-input rounded-md p-2`}
            type="text"
            placeholder="Enter Title Here..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700"
            onClick={createPasteHandler}
          >
            {pasteId ? "Update My Paste" : "Create My Paste"}
          </button>
          {pasteId && (
            <button
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700"
              onClick={() => dispatch(resetAllPastes())}
            >
              <PlusCircle size={20} />
            </button>
          )}
        </div>
        <div
          className={`w-full flex flex-col items-start relative rounded bg-opacity-10 border border-[rgba(128,121,121,0.3)] backdrop-blur-2xl`}
        >
          <div
            className={`w-full rounded-t flex items-center justify-between gap-x-4 px-4 py-2 border-b border-[rgba(128,121,121,0.3)]`}
          >
            <div className="w-full flex gap-x-[6px] items-center select-none group">
              <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(255,95,87)]" />

              <div
                className={`w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(254,188,46)]`}
              />

              <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(45,200,66)]" />
            </div>
            {/* Circle and copy btn */}
            <div
              className={`w-fit rounded-t flex items-center justify-between gap-x-4 px-4`}
            >
              {/*Copy  button */}
              <button
                className={`flex justify-center items-center  transition-all duration-300 ease-in-out group`}
                onClick={() => {
                  navigator.clipboard.writeText(content);
                  toast.success("Copied to Clipboard");
                }}
              >
                <Copy className="group-hover:text-sucess-500" size={20} />
              </button>
            </div>
          </div>
          <textarea
            className="w-full"
            value={content}
            placeholder="enter content here...."
            onChange={(e) => setContent(e.target.value)}
            rows={20}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
