import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, ArrowRight, Mail, Lock } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import API from "../../api";
import toast from "react-hot-toast";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    console.log("Login started");

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      console.log("Response:", res.data);

      localStorage.setItem("token", res.data.token);
      toast.success("Login successful ✅");
      navigate("/");

    } catch (err) {
      console.log("ERROR:", err);
      toast.error(err.response?.data?.message || "Login failed ❌");
    } finally {
      console.log("Finished");
      setLoading(false);
    }
  };
  return (
    <div className="min-h-[100dvh] bg-[#F7F8FA] dark:bg-[#020617] flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-300">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] hidden dark:block"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-600/20 rounded-full blur-[120px] hidden dark:block"></div>

      <div className="w-full max-w-md relative z-10">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-primary dark:bg-gradient-to-br dark:from-purple-600 dark:via-fuchsia-500 dark:to-pink-500 p-4 rounded-3xl mb-4">
            <Brain size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white">
            BrainPop
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Ready to learn something new?
          </p>
        </div>

        {/* Card */}
        <Card noPadding>
          <form onSubmit={handleLogin} className="p-6 sm:p-8 space-y-5">

            {/* Email */}
            <div>
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border rounded-xl dark:bg-white/5 dark:text-white"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 block">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border rounded-xl dark:bg-white/5 dark:text-white"
                  required
                />
              </div>
            </div>

            {/* Button */}
            <Button
              type="submit"
              className="w-full flex items-center justify-center gap-2"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={18} />}
            </Button>

          </form>
        </Card>
      </div>
    </div>
  );
}

export default Login;