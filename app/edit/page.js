"use client";
import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";

const EditBitTree = () => {
  const { data: session } = useSession();
  const email = session?.user?.email || "";
  const searchParams = useSearchParams();
  const handle = searchParams.get("handle") || "";

  const [links, setLinks] = useState([{ link: "", linktext: "" }]);
  const [pic, setPic] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      if (!email || !handle) return;
      try {
        const response = await fetch(`/api/check?email=${email}`);
        const data = await response.json();
        if (data?.success && data?.handle === handle) {
          setLinks(data.links || [{ link: "", linktext: "" }]);
          setPic(data.pic || "");
          setDesc(data.desc || "");
        }
      } catch (err) {
        console.error("Error fetching tree:", err);
        toast.error("Failed to load your BitTree.");
      }
    };

    fetchData();
  }, [email, handle]);

  const handleChange = (index, link, linktext) => {
    setLinks((prev) =>
      prev.map((item, i) => (i === index ? { link, linktext } : item))
    );
  };

  const addLink = () => {
    setLinks([...links, { link: "", linktext: "" }]);
  };

  const submitChanges = async () => {
    if (!session) {
      toast.error("You must be logged in to submit.");
      return;
    }

    const body = {
      handle,
      email,
    };
    if (links[0].linktext.trim()) body.links = links;
    if (pic.trim()) body.pic = pic;
    if (desc.trim()) body.desc = desc;

    try {
      const response = await fetch("/api/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const result = await response.json();
      if (result.success) {
        toast.success("BitTree updated successfully!");
      } else {
        toast.error(result.message || "Something went wrong.");
      }
    } catch (err) {
      toast.error("Failed to update BitTree.");
    }
  };

  return (
    <div className="bg-[#E9C0E9] grid grid-cols-2">
      <div className="flex flex-col justify-center items-center text-gray-900 px-8">
        <div className="flex flex-col gap-5 my-8 w-full">
          <h1 className="font-bold text-4xl">Edit your Bittree</h1>

          <div className="item">
            <h2 className="font-semibold text-2xl">Your Handle</h2>
            <div className="mx-4">
              <input
                value={handle}
                disabled
                className="w-full px-4 py-2 my-2 bg-gray-200 rounded-full cursor-not-allowed"
              />
            </div>
          </div>

          <div className="item">
            <h2 className="font-semibold text-2xl">Update Your Links</h2>
            {links.map((item, index) => (
              <div key={index} className="mx-4 flex gap-2">
                <input
                  value={item.link}
                  onChange={(e) =>
                    handleChange(index, e.target.value, item.linktext)
                  }
                  className="w-1/2 px-4 py-2 my-2 rounded-full"
                  type="text"
                  placeholder="Enter link"
                />
                <input
                  value={item.linktext}
                  onChange={(e) =>
                    handleChange(index, item.link, e.target.value)
                  }
                  className="w-1/2 px-4 py-2 my-2 rounded-full"
                  type="text"
                  placeholder="Enter link text"
                />
              </div>
            ))}
            <button
              onClick={addLink}
              className="p-2 px-5 mx-4 mt-2 bg-slate-900 text-white font-bold rounded-full"
            >
              + Add Link
            </button>
          </div>

          <div className="item">
            <h2 className="font-semibold text-2xl">Update Picture & Description</h2>
            <div className="mx-4 flex flex-col">
              <input
                value={pic}
                onChange={(e) => setPic(e.target.value)}
                className="px-4 py-2 my-2 rounded-full"
                type="text"
                placeholder="Link to your Picture"
              />
              <input
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="px-4 py-2 my-2 rounded-full"
                type="text"
                placeholder="Enter description"
              />
              <button
                onClick={submitChanges}
                disabled={!links[0].linktext}
                className="disabled:bg-gray-500 p-3 px-6 mt-4 bg-slate-900 text-white font-bold rounded-full"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-screen bg-[#E9C0E9]">
        <img
          className="h-full object-contain"
          src="/generate.png"
          alt="Edit your BitTree"
        />
        <ToastContainer />
      </div>
    </div>
  );
};

export default EditBitTree;
