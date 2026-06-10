import { useEffect, useState } from "react";
import "./App.css";

import { db } from "./firebaseConfig";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  Timestamp,
} from "firebase/firestore";

function App() {
  const [rm, setRm] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [alunos, setAlunos] = useState([]);

  const alunosCollection = collection(db, "BD3-NoSQL-Firestore");

  async function listarAlunos() {
    const dados = await getDocs(alunosCollection);

    const lista = dados.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    setAlunos(lista);
  }

  async function cadastrarAluno(e) {
    e.preventDefault();

    await addDoc(alunosCollection, {
      rm,
      nome,
      email,
      dataNascimento: Timestamp.fromDate(
        new Date(dataNascimento)
      ),
    });

    setRm("");
    setNome("");
    setEmail("");
    setDataNascimento("");

    listarAlunos();
  }

  async function excluirAluno(id) {
    await deleteDoc(doc(db, "BD3-NoSQL-Firestore", id));
    listarAlunos();
  }

  useEffect(() => {
    listarAlunos();
  }, []);

  return (
    <div className="container">
      <h1>Cadastro de Alunos</h1>

      <form onSubmit={cadastrarAluno} className="formulario">
        <input
          type="text"
          placeholder="RM"
          value={rm}
          onChange={(e) => setRm(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="date"
          value={dataNascimento}
          onChange={(e) => setDataNascimento(e.target.value)}
          required
        />

        <button type="submit">Cadastrar</button>
      </form>

      <div className="lista">
        <h2>Alunos Cadastrados</h2>

        {alunos.map((aluno) => (
          <div key={aluno.id} className="card">
  <div className="cardHeader">
    <div className="avatar">
      {aluno.nome.charAt(0).toUpperCase()}
    </div>

    <div>
      <h3>{aluno.nome}</h3>
      <span className="rmBadge">RM {aluno.rm}</span>
    </div>
  </div>

  <div className="cardBody">
    <p>
      📧 <strong>E-mail:</strong> {aluno.email}
    </p>

    <p>
      🎂 <strong>Nascimento:</strong>{" "}
      {aluno.dataNascimento
        ?.toDate()
        .toLocaleDateString("pt-BR")}
    </p>
  </div>

  <button
    className="btnExcluir"
    onClick={() => excluirAluno(aluno.id)}
  >
    🗑 Excluir Aluno
  </button>
</div>
        ))}
      </div>
    </div>
  );
}

export default App;