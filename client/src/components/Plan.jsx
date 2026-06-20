import React, { useState, useEffect } from "react";
import { useUser, SignInButton, useAuth } from "@clerk/clerk-react";
import axios from "axios";
import toast from "react-hot-toast";

const Plan = () => {
  const { user } = useUser();
  const { getToken } = useAuth();
  const [activePlan, setActivePlan] = useState("Free");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.publicMetadata?.plan === "premium") {
      setActivePlan("Pro");
    } else {
      setActivePlan("Free");
    }
  }, [user]);

  const handleSubscribe = async (plan) => {
    setLoading(true);
    const targetPlan = plan === "Pro" ? "premium" : "free";
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/user/update-plan`,
        { plan: targetPlan },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) {
        toast.success(`Successfully switched to ${plan === "Pro" ? "Premium" : "Free"} plan!`);
        setActivePlan(plan);
        window.location.reload();
      } else {
        toast.error(data.message || "Failed to switch plan.");
      }
    } catch (error) {
      toast.error(error.message || "Failed to switch plan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in-on-scroll max-w-2xl mx-auto z-20 my-30">
      <div className="text-center">
        <h2 className="text-slate-700 text-[42px] font-semibold">
          Choose Your Plan
        </h2>
        <p className="text-gray-500 max-w-lg mx-auto">
          Start for free and scale up as you grow. Find the perfect plan for
          your content creation needs.
        </p>
      </div>

      <div className="mt-14 max-sm:mx-8 flex flex-col sm:flex-row gap-6 justify-center items-stretch">
        {/* Free Plan */}
        <div className={`bg-white border rounded-2xl p-8 w-full sm:w-1/2 hover:shadow-xl hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-300 ease-in-out relative flex flex-col ${activePlan === 'Free' ? 'border-blue-200 shadow-md' : 'border-gray-200'}`}>
          {activePlan === "Free" && <div className="absolute top-4 right-4 bg-gray-800 text-white text-[10px] uppercase font-bold px-3 py-1 rounded">Active</div>}
          <h3 className="text-xl font-bold mb-2 text-slate-800">Free</h3>
          <p className="text-4xl font-bold mb-2 text-slate-900">$0</p>
          <p className="text-gray-500 text-sm mb-6">Always free</p>
          
          <div className="border-t border-gray-100 pt-6 flex-1">
            <ul className="text-left text-sm text-gray-600 mb-8 space-y-4">
              <li className="flex items-center gap-2"><span className="text-gray-400">✓</span> Title Generation</li>
              <li className="flex items-center gap-2"><span className="text-gray-400">✓</span> Article Generation</li>
            </ul>
          </div>

          {!user ? (
            <div className="mt-auto">
              <SignInButton mode="modal">
                <button className="w-full py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-900 transition cursor-pointer font-medium text-sm">
                  Sign In to access
                </button>
              </SignInButton>
            </div>
          ) : activePlan !== "Free" && (
            <div className="mt-auto">
               <button onClick={() => handleSubscribe("Free")} disabled={loading} className="w-full py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-900 transition cursor-pointer font-medium text-sm disabled:opacity-50">
                 {loading ? "Switching..." : "Switch to Free plan"}
               </button>
            </div>
          )}
        </div>

        {/* Premium Plan */}
        <div className={`bg-[#fafafa] border rounded-2xl p-8 w-full sm:w-1/2 hover:shadow-xl hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-300 ease-in-out relative flex flex-col ${activePlan === 'Pro' ? 'shadow-md border-blue-200' : 'border-gray-200'}`}>
          {activePlan === "Pro" && <div className="absolute top-4 right-4 bg-gray-800 text-white text-[10px] uppercase font-bold px-3 py-1 rounded">Active</div>}
          
          <h3 className="text-xl font-bold mb-2 text-slate-800">Premium</h3>
          <p className="text-4xl font-bold mb-2 text-slate-900">$16<span className="text-sm text-gray-500 font-normal"> /month</span></p>
          <p className="text-gray-500 text-sm mb-6">Only billed monthly</p>

          <div className="border-t border-gray-100 pt-6 flex-1">
            <ul className="text-left text-sm text-gray-600 mb-8 space-y-4">
              <li className="flex items-center gap-2"><span className="text-gray-400">✓</span> Title Generation</li>
              <li className="flex items-center gap-2"><span className="text-gray-400">✓</span> Article Generation</li>
              <li className="flex items-center gap-2"><span className="text-gray-400">✓</span> Generate Images</li>
              <li className="flex items-center gap-2"><span className="text-gray-400">✓</span> Remove Background</li>
              <li className="flex items-center gap-2"><span className="text-gray-400">✓</span> Remove Object</li>
              <li className="flex items-center gap-2"><span className="text-gray-400">✓</span> Resume Review</li>
            </ul>
          </div>

          {!user ? (
            <div className="mt-auto">
              <SignInButton mode="modal">
                <button className="w-full py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-900 transition cursor-pointer font-medium text-sm">
                  Sign In to access
                </button>
              </SignInButton>
            </div>
          ) : activePlan !== "Pro" && (
            <div className="mt-auto">
               <button onClick={() => handleSubscribe("Pro")} disabled={loading} className="w-full py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-900 transition cursor-pointer font-medium text-sm disabled:opacity-50">
                 {loading ? "Switching..." : "Switch to Premium plan"}
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Plan;
