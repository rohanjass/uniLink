"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
export default function Home() {
  const router = useRouter();
  const [text, setText] = useState("")
  const [hasTree, setHasTree] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const fetchTree = async () => {
      if (session?.user?.email) {
        try {
          const res = await fetch(`/api/check?email=${session.user.email}`);
          const data = await res.json();
          if (data?.success && data?.handle) {
            setText(data.handle);
            setHasTree(true);
          }
        } catch (err) {
          console.error("Error checking tree:", err);
        }
      }
    };

    fetchTree();
  }, [session]);


  const createTree = () => {
    router.push(`/generate?handle=${text}`)
  }
  return (
    <main>
      <section className="bg-[#254f1a] min-h-[100vh] grid grid-cols-2 pt-26">
        <div className="flex justify-center flex-col ml-[10vw] gap-3">
          <p className="text-yellow-300 font-bold text-7xl">Everything you </p>
          <p className="text-yellow-300 font-bold text-7xl">are. In one,</p>
          <p className="text-yellow-300 font-bold text-7xl">simple link in bio.</p>
          <p className="text-yellow-300 text-xl my-4">Join 50M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>
          <div className="input flex gap-2">

            {session && hasTree ? (
              <>
                <div className="flex items-center rounded-full bg-white px-4 py-2 shadow-md">
                  <p className="text-black font-semibold mr-2">{`http://localhost:3000//${text}`}</p>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`http://localhost:3000//${text}`);
                    }}
                    className="bg-yellow-500 text-white font-bold px-3 py-1 rounded-full ml-2 hover:bg-yellow-700 transition"
                  >
                    Copy
                  </button>
                </div>
                <button
                  onClick={() => router.push(`/edit?handle=${text}`)}
                  className="bg-pink-300 rounded-full px-6 py-3 font-semibold hover:bg-pink-400 transition"
                >
                  Edit your Tree
                </button>
              </>
            ) : (
              <>
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="px-2 py-2 focus:outline-green-800 rounded-md"
                  type="text"
                  placeholder="Enter your Handle"
                />
                <button
                  onClick={() => router.push(`/generate?handle=${text}`)}
                  className="bg-pink-300 rounded-full px-4 py-4 font-semibold"
                >
                  Claim your Bittree
                </button>
              </>
            )}


          </div>
        </div>
        <div className="flex items-center justify-center flex-col mr-[10vw]">
          <img src="/home.png" alt="homepage image" />

        </div>
      </section>
      <section className="bg-red-700 min-h-[100vh]">
        <div className="max-w-6xl mx-auto py-20">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-white text-5xl font-bold mb-6">Why Choose Bittree?</h2>
            <p className="text-red-100 text-xl max-w-3xl mx-auto">
              Powerful features designed to help you grow your audience and showcase your brand
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Feature 1 */}
            <div className="bg-white/10 rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-red-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                </svg>
              </div>
              <h3 className="text-white text-2xl font-bold mb-4">Easy Customization</h3>
              <p className="text-red-100">
                Personalize your Bittree with custom themes, colors, and layouts that match your brand perfectly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/10 rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-pink-400 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-red-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-white text-2xl font-bold mb-4">Analytics & Insights</h3>
              <p className="text-red-100">
                Track your link performance with detailed analytics to understand your audience better.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/10 rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-red-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
              <h3 className="text-white text-2xl font-bold mb-4">Multiple Link Types</h3>
              <p className="text-red-100">
                Add social links, websites, videos, music, and more - all in one organized place.
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid md:grid-cols-4 gap-8 text-center mb-16">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-yellow-300 mb-2">50M+</div>
              <div className="text-red-100">Active Users</div>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-pink-300 mb-2">1B+</div>
              <div className="text-red-100">Links Created</div>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-green-300 mb-2">99.9%</div>
              <div className="text-red-100">Uptime</div>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-blue-300 mb-2">24/7</div>
              <div className="text-red-100">Support</div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-red-800 font-bold py-4 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
              Get Started for Free
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
