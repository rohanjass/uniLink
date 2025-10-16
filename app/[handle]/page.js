import Link from "next/link";
import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
    const handle = (await params).handle
    const client = await clientPromise
    const db = client.db("radsLink");
    const collection = db.collection("links");
    const item = await collection.findOne({ handle: handle })

    if (!item) {
        return notFound()
    }

    return <div className="relative min-h-screen flex justify-center items-start py-10 overflow-hidden">
      {/* Blurred Background Image */}
      <img
        src={item.pic}
        alt="bg-blur"
        className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-30 z-0"
      />

      <div className="relative z-10">
        {item && <div className="photo flex justify-center flex-col items-center gap-4">
            <div className="relative flex justify-center items-center">
                {/* Blurred Background Image */}
                <img
                    src={item.pic}
                    alt="blur-bg"
                    className="absolute w-40 h-40 object-cover blur-lg scale-110 rounded-full opacity-60 z-0"
                />

                {/* Focused Foreground Image */}
                <img
                    src={item.pic}
                    alt="noImg"
                    className="relative rounded-full w-38 h-38 object-cover z-10"
                />
            </div>

            <span className="font-bold text-xl text-white">@{item.handle}</span>
            <span className="desc w-80 text-center text-grey">{item.desc}</span>
            <div className="Links">
                {item.links.map((item, index) => {
                    return <Link key={index} href={item.link}>
                        <div className="bg-white py-4 shadow-lg px-2 min-w-96 flex justify-center rounded-md my-3 text-black transform transition-transform duration-300 hover:scale-105">
                            {item.linktext}
                        </div>
                    </Link>
                })}
            </div>
        </div>}
    </div>
    </div>

}