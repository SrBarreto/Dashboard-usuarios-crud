import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cargo, setCargo] = useState("");
  const [editando, setEditando] = useState(null);

  const url = "http://localhost:3001/users";

  const carregarUsuarios = async () => {
    try {
      const resposta = await axios.get(url);
      setUsuarios(resposta.data);
    } catch (err) {
      console.error("Erro ao carregar:", err);
    }
  };

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const handleSaveUser = async (e) => {
    e.preventDefault();
    if (!nome || !email || !cargo) return alert("Preencha todos os campos!");

    const dadosUsuario = { name: nome, email, cargo };
    try {
      if (editando) {
        await axios.put(`${url}/${editando}`, dadosUsuario);
        setEditando(null);
      } else {
        await axios.post(url, dadosUsuario);
      }
      setNome("");
      setEmail("");
      setCargo("");
      carregarUsuarios();
    } catch (err) {
      alert("Erro ao salvar dados!");
    }
  };

  const prepararEdicao = (user) => {
    setEditando(user.id);
    setNome(user.name);
    setEmail(user.email);
    setCargo(user.cargo);
  };

  const deleteUser = async (id) => {
    if (confirm("Deseja realmente excluir este usuário?")) {
      await axios.delete(`${url}/${id}`);
      carregarUsuarios();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
      <div className="mx-auto max-w-4xl">
        {/* Cabeçalho */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-black text-indigo-700 tracking-tight">
            Gestão de Colaboradores
          </h1>
          <p className="mt-2 text-slate-500 font-medium">
            Dashboard Administrativo • CRUD & API
          </p>
        </header>

        {/* Formulário de Cadastro/Edição */}
        <section className="mb-12 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-indigo-100 border border-slate-100">
          <div
            className={`p-1 text-center text-xs font-bold uppercase tracking-widest text-white ${editando ? "bg-orange-500" : "bg-indigo-600"}`}
          >
            {editando ? "Modo de Edição Ativo" : "Cadastro de Novo Usuário"}
          </div>

          <form onSubmit={handleSaveUser} className="p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 ml-1">
                  Nome Completo
                </label>
                <input
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="Ex: Roger Barreto"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 ml-1">
                  E-mail Corporativo
                </label>
                <input
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="exemplo@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)} // Corrigido para setNome no seu código anterior? Não, use setEmail!
                  type="email"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700 ml-1">
                Cargo ou Função
              </label>
              <input
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                placeholder="Ex: Desenvolvedor Front-end"
                value={cargo}
                onChange={(e) => setCargo(e.target.value)}
              />
            </div>

            <div className="mt-8 flex gap-4">
              <button
                type="submit"
                className={`flex-1 rounded-2xl py-4 font-black text-white shadow-lg transition-all active:scale-95 ${editando ? "bg-orange-500 hover:bg-orange-600" : "bg-indigo-600 hover:bg-indigo-700"}`}
              >
                {editando ? "SALVAR ALTERAÇÕES" : "CONFIRMAR CADASTRO"}
              </button>

              {editando && (
                <button
                  type="button"
                  onClick={() => {
                    setEditando(null);
                    setNome("");
                    setEmail("");
                    setCargo("");
                  }}
                  className="rounded-2xl bg-slate-200 px-8 py-4 font-bold text-slate-600 hover:bg-slate-300 transition-colors"
                >
                  CANCELAR
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Listagem de Usuários */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {usuarios.map((user) => (
            <div
              key={user.id}
              className="group relative flex flex-col justify-between rounded-3xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:border-indigo-100 transition-all"
            >
              <div>
                <span className="inline-block rounded-lg bg-indigo-50 px-3 py-1 text-xs font-bold uppercase text-indigo-600 mb-3">
                  {user.cargo}
                </span>
                <h4 className="text-xl font-bold text-slate-800">
                  {user.name}
                </h4>
                <p className="text-slate-400 text-sm mt-1">{user.email}</p>
              </div>

              <div className="mt-6 flex gap-3 border-t border-slate-50 pt-4">
                <button
                  onClick={() => prepararEdicao(user)}
                  className="flex-1 rounded-xl bg-slate-50 py-2 text-sm font-bold text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all"
                >
                  Editar
                </button>
                <button
                  onClick={() => deleteUser(user.id)}
                  className="flex-1 rounded-xl bg-red-50 py-2 text-sm font-bold text-red-500 hover:bg-red-500 hover:text-white transition-all"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
