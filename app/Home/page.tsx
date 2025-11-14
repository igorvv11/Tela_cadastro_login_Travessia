"use client";

import { useState } from "react";
import Singup from "@/_components/SingUp";
import Login from "@/_components/Login";
import Button from "@/_components/Button";

const Home = () => {
  // Estado para controlar qual modal exibir: 'login', 'signup' ou null (nenhum)
  const [modalView, setModalView] = useState<"login" | "signup" | null>(null);

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <header className="w-full bg-bgBtnSecondary shadow-md">
          <div className="p-4 flex justify-between items-center container mx-auto">
            <h1 className="text-2xl font-bold text-black">Travessia</h1>
            <nav className="flex items-center space-x-6">
              <a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Início
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Sobre
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Contato
              </a>

              {/* 3. Botão de Login agora abre o modal de login */}
              <Button
                btnText="Login"
                link="#"
                variant="primary"
                onClick={() => setModalView("login")}
              />
              {/* 4. Botão de Cadastro agora abre o modal de cadastro */}
              <Button
                btnText="Cadastrar"
                link="#"
                variant="secondary"
                onClick={() => setModalView("signup")}
              />
            </nav>
          </div>
        </header>
        <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
          <h2 className="text-4xl font-bold mb-6 text-center text-black">
            Bem-vindo à Travessia
          </h2>
          <p className="text-lg text-center max-w-xl mb-8 text-black">
            Sua plataforma de conexão e oportunidades. Faça parte da nossa
            comunidade e descubra novas possibilidades.
          </p>
        </main>

        {/* Renderização condicional dos modais */}
        {modalView === "login" && <Login onClose={() => setModalView(null)} />}
        {modalView === "signup" && (
          <Singup onClose={() => setModalView(null)} />
        )}
      </div>
    </>
  );
};
export default Home;
