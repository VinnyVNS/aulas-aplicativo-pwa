import { useEffect, useState } from "react";
import BotaoCustomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";
import CampoCustomizado from "../../componentes/CampoCustomizado/CampoCustomizado";
import Principal from "../../componentes/Principal/Principal";
import "./PaginaCadastroCliente.css";
import {
  formatarComMascara,
  MASCARA_CEP,
  MASCARA_CPF,
  MASCARA_DATA_NASCIMENTO,
  MASCARA_NOME,
  MASCARA_TELEFONE,
} from "../../utils/formatarComMascara";
import { toast } from "react-toastify";
import validarCPF from "../../utils/validarCpf";
import validarEmail from "../../utils/validarEmail";
import { buscarClientes, salvarCliente } from "../../servicos/clientes.servico";
import validarDataNascimento from "../../utils/validarDataNascimento";
import validarTelefone from "../../utils/validarTelefone";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function PaginaCadastroCliente() {
  const navigate = useNavigate();

  const [formCliente, setFormCliente] = useState({
    id: "",
    nome: "",
    email: "",
    cpf: "",
    dataNascimento: "",
    telefone: "",
    cep: "",
    rua: "",
    bairro: "",
    cidade: "",
    estado: "",
  });

  const params = useParams();

  useEffect(() => {
    if (params.id) {
      const clienteParaEditar = buscarClientes().find(
        (item) => item.id === +params.id,
      );

      if (clienteParaEditar) {
        setFormCliente(clienteParaEditar);
      }
    }
  }, [params.id]);

  const salvar = () => {
    if (!formCliente.nome.trim() || !formCliente.email.trim()) {
      toast.error("Os campos nome e email são obrigatórios!", {
        theme: "colored",
        hideProgressBar: true,
        autoClose: 2000,
      });
      return;
    }

    if (!validarEmail(formCliente.email)) {
      toast.error("Email inválido ou incompleto!", {
        theme: "colored",
        hideProgressBar: true,
        autoClose: 2000,
      });
      return;
    }

    if (formCliente.cpf.trim() && !validarCPF(formCliente.cpf)) {
      toast.error("CPF inválido ou incompleto!", {
        theme: "colored",
        hideProgressBar: true,
        autoClose: 2000,
      });
      return;
    }

    if (
      formCliente.dataNascimento.trim() &&
      !validarDataNascimento(formCliente.dataNascimento)
    ) {
      toast.error("Data de nascimento inválida ou incompleta!", {
        theme: "colored",
        hideProgressBar: true,
        autoClose: 2000,
      });
      return;
    }

    if (formCliente.telefone.trim() && !validarTelefone(formCliente.telefone)) {
      toast.error("Telefone inválido ou incompleto!", {
        theme: "colored",
        hideProgressBar: true,
        autoClose: 2000,
      });
      return;
    }

    salvarCliente(formCliente);
    toast.success("Cliente salvo com sucesso!", {
      theme: "colored",
      hideProgressBar: true,
      autoClose: 2000,
    });

    console.log(formCliente);

    navigate("/lista-clientes");
  };

  const buscarCep = async () => {
    try {
      const resposta = await axios.get(
        `https://viacep.com.br/ws/${formCliente.cep}/json/`,
      );

      setFormCliente({
        ...formCliente,
        rua: resposta.data.logradouro,
        bairro: resposta.data.bairro,
        cidade: resposta.data.localidade,
        estado: resposta.data.uf,
      });
    } catch (error) {}
  };

  const titulo = formCliente.id ? "Editar Cliente" : "Novo Cliente";
  const voltarPara = formCliente.id ? "/lista-clientes" : "/";

  return (
    <Principal titulo={titulo} voltarPara={voltarPara}>
      <CampoCustomizado
        label="CEP"
        value={formCliente.cep}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            cep: formatarComMascara(e.target.value, MASCARA_CEP),
          })
        }
        onBlur={buscarCep}
      />

      <CampoCustomizado
        label="Rua"
        value={formCliente.rua}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            rua: e.target.value,
          })
        }
      />

      <CampoCustomizado
        label="Bairro"
        value={formCliente.bairro}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            bairro: e.target.value,
          })
        }
      />

      <CampoCustomizado
        label="Cidade"
        value={formCliente.cidade}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            cidade: e.target.value,
          })
        }
      />

      <CampoCustomizado
        label="Estado"
        value={formCliente.estado}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            estado: e.target.value,
          })
        }
      />

      <hr />

      <CampoCustomizado
        label="Nome *"
        maxLength={50}
        placeholder="Digite seu nome..."
        value={formCliente.nome}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            nome: formatarComMascara(e.target.value, MASCARA_NOME),
          })
        }
      />
      <CampoCustomizado
        label="Email *"
        maxLength={50}
        placeholder="Digite seu email..."
        value={formCliente.email}
        onChange={(e) =>
          setFormCliente({ ...formCliente, email: e.target.value })
        }
      />
      <CampoCustomizado
        label="CPF"
        placeholder="Digite seu CPF..."
        value={formCliente.cpf}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            cpf: formatarComMascara(e.target.value, MASCARA_CPF),
          })
        }
      />
      <CampoCustomizado
        label="Data de Nascimento"
        placeholder="Digite sua data de nascimento..."
        value={formCliente.dataNascimento}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            dataNascimento: formatarComMascara(
              e.target.value,
              MASCARA_DATA_NASCIMENTO,
            ),
          })
        }
      />
      <CampoCustomizado
        label="Telefone"
        placeholder="Digite seu telefone..."
        value={formCliente.telefone}
        onChange={(e) =>
          setFormCliente({
            ...formCliente,
            telefone: formatarComMascara(e.target.value, MASCARA_TELEFONE),
          })
        }
      />

      <CampoCustomizado
        type="file"
        accept="image/*"
        label="Foto"
        onChange={(e) => {
          const imagem = e.target.files[0];
          if (imagem) {
            const reader = new FileReader();
            reader.onload = (event) => {
              setFormCliente({ ...formCliente, foto: event.target.result });
            };
            reader.readAsDataURL(imagem);
          }
        }}
      />

      {formCliente.foto && (
        <div>
          <img
            src={formCliente.foto}
            alt="Foto do Cliente"
            style={{
              width: "150px",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        </div>
      )}

      <BotaoCustomizado tipo="primario" aoClicar={salvar}>
        Salvar
      </BotaoCustomizado>
    </Principal>
  );
}

export default PaginaCadastroCliente;
