// /app/api/check/route.js
import clientPromise from "@/lib/mongodb";

export async function GET(req) {
  const email = new URL(req.url).searchParams.get("email");
  if (!email) {
    return Response.json({ success: false, message: "Email is required" });
  }

  const client = await clientPromise;
  const db = client.db("radsLink");
  const collection = db.collection("links");

  const userTree = await collection.findOne({ email });
  if (userTree) {
    return Response.json({ success: true, handle: userTree.handle });
  } else {
    return Response.json({ success: false, message: "Tree not found" });
  }
}
