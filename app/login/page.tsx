"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Page() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    if (email && senha) {
      router.push("/");
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-black text-white">
      <form onSubmit={handleLogin} className="bg-gray-900 p-6 rounded">
        <h1 className="text-xl mb-4">Login</h1>

        <input
          placeholder="email"
          className="block mb-2 p-2 text-black w-full"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="senha"
          type="password"
          className="block mb-4 p-2 text-black w-full"
          onChange={(e) => setSenha(e.target.value)}
        />

        <button className="bg-purple-600 p-2 rounded w-full">
          Entrar
        </button>
      </form>
    </main>
  );
}

