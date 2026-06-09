import express from "express";
import sql from "./database.js";
import { CompararHash, CriarHash } from "./utilits.js";
const routes = express.Router();
//USUÁRIO
routes.post("/login", async (req, res) => {
  try {
    const { user, password } = req.body;
    const resposta =
      await sql`select * from usuarios where usuario = ${user}`;
      console.log(password, resposta[0].password)
    const comparar = CompararHash(password, resposta[0].password);
    if (comparar) {
      return res.status(200).json(resposta[0]);
    }
    return res.status(401).json("erro ao logar");
  } catch (error) {
    console.log(error);
    return res.status(500);
  }
});
routes.get("/usuarios", async (req, res) => {
  const resposta = await sql`select * from usuarios`;
  return res.status(200).json(resposta);
});
routes.get("/usuario/:id", async (req, res) => {
  const { id } = req.params;
  const resposta = await sql`select * from usuarios where id_user= ${id}`;
  return res.status(200).json(resposta[0]);
});

routes.post("/cadastro", async (req, res) => {
  try {
    const { user, password } = req.body;
    const senhaHash = await CriarHash(password, 10);
    await sql`INSERT INTO usuarios(usuario, password) VALUES (${user},${senhaHash})`;
    return res.status(201).json();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      error: "Erro interno ao cadastrar usuário",
    });
  }
});
routes.delete("/deletar/:id", async (req, res) => {
  const { id } = req.params;
  await sql`delete from usuarios where id_user = ${id}`;
  return res.status(200).json("Deletado");
});
routes.put("/editarUser/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome_p } = req.body;
    const resposta = await sql`UPDATE usuarios
	SET usuario=${nome_p}	WHERE id_user=${id} RETURNING *;`;
    return res.status(200).json(resposta[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao deletar produto" });
  }
});
//PRODUTOS
routes.get("/produtos", async (req, res) => {
  const { search } = req.query;
  let rows;
  if (search) {
    rows = await sql`
        SELECT *
        FROM produtos
        WHERE 
          nome_prod ILIKE ${"%" + search + "%"}
      `;
  } else {
    rows = await sql`
       select * from produtos
      `;
  }
  return res.status(200).json(rows);
});

routes.get("/produto/:id", async (req, res) => {
  const { id } = req.params;
  const resposta = await sql`select * from produtos where id_prod=${id}`;
  return res.status(200).json(resposta[0]);
});

routes.post("/cad_produto", async (req, res) => {
  try {
    const {
      nome_p,
      quantidade,
      unid_med,
      valor,
      dat_validade,
      dat_ent,
      caracteristicas,
    } = req.body;
    // console.log(nome_p)
    const resposta =
      await sql`INSERT INTO public.produtos(nome_prod, quantidade, unid_med, valor, dat_validade, dat_ent, caracteristicas)
	VALUES (${nome_p},${quantidade}, ${unid_med},${valor},${dat_validade},${dat_ent}, ${caracteristicas}) RETURNING *`;
    return res.status(201).json(resposta[0]);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      error: "Erro interno ao cadastrar produto",
    });
  }
});

routes.delete("/deletar/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await sql`DELETE FROM produtos WHERE id_prod = ${id}`;
    return res.status(200).json({ message: "Produto deletado" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao deletar produto" });
  }
});

routes.put("/editar/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nome_p,
      quantidade,
      valor,
      dat_validade,
      dat_ent,
      dat_saida,
      caracteristicas,
    } = req.body;
    const resposta = await sql`UPDATE produtos
	SET nome_prod=${nome_p}, quantidade=${quantidade}, valor=${valor}, dat_validade=${dat_validade}, dat_ent=${dat_ent}, dat_saida=${dat_saida}, caracteristicas=${caracteristicas}
	WHERE id_prod=${id} RETURNING *;`;
    return res.status(200).json(resposta[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao deletar produto" });
  }
});

export default routes;
