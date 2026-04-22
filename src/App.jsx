import { useState, useEffect } from "react";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);
  const [busca, setBusca] = useState("");

  async function buscarUsuarios() {
    setLoading(true);
    setErro(null);

    try {
  
      const dados = [
        {
          id: 1,
          name: "Neymar Jr",
          email: "neymar@futebol.com",
          address: { city: "Santos" }
        },
        {
          id: 2,
          name: "Anitta",
          email: "anitta@musica.com",
          address: { city: "Rio de Janeiro" }
        },
        {
          id: 3,
          name: "Gusttavo Lima",
          email: "gusttavo@musica.com",
          address: { city: "Goiânia" }
        },
        {
          id: 4,
          name: "Ivete Sangalo",
          email: "ivete@musica.com",
          address: { city: "Salvador" }
        },
        {
          id: 5,
          name: "Whindersson Nunes",
          email: "whindersson@chicomoedas.com",
          address: { city: "Teresina" }
        },
        {
          id: 6,
          name: "Bruna Marquezine",
          email: "bruna@neymar.com",
          address: { city: "Duque de Caxias" }
        },
        {
          id: 7,
          name: "Luan Santana",
          email: "luan@teesperando.com",
          address: { city: "Campo Grande" }
        },
        {
          id: 8,
          name: "Juliette",
          email: "juliette@bbb.com",
          address: { city: "Campina Grande" }
        }
      ];

      setTimeout(() => {
        setUsuarios(dados);
        setLoading(false);
      }, 1000);

    } catch (error) {
      console.error("Erro!", error);
      setErro("Erro ao carregar usuários.");
      setLoading(false);
    }
  }

  useEffect(() => {
    buscarUsuarios();
  }, []);

  const usuariosFiltrados = usuarios.filter((usuario) =>
    usuario.name.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Famosos do Brasil</h1>

      <input
        type="text"
        placeholder="Buscar famoso..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ padding: "8px", marginBottom: "15px", width: "100%" }}
      />

      {loading && <p>Carregando...</p>}
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <ul>
        {usuariosFiltrados.map((usuario) => (
          <li key={usuario.id} style={{ marginBottom: "10px" }}>
            <strong>{usuario.name}</strong> <br />
            Email: {usuario.email} <br />
            Cidade: {usuario.address.city}
          </li>
        ))}
      </ul>

      <button onClick={buscarUsuarios} style={{ marginTop: "15px" }}>
        Recarregar
      </button>
    </div>
  );
}

export default App;