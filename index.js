const express = require("express");
const axios = require("axios");
const app = express();

const CLIENT_ID = "22166";
const CLIENT_SECRET = "3727f6984d35359b8a75483f5fda74cb280559f3398719c0";
const REDIRECT_URI = "https://morashop-oauth.vercel.app/callback";

app.get("/", (req,res)=>res.send("Servidor OAuth de Morashop funcionando"));

app.get("/callback", async (req, res) => {
  const { code } = req.query;
  if (!code) return res.status(400).send("Falta parámetro code");
  try {
    const r = await axios.post("https://www.tiendanube.com/apps/authorize/token", {
      client_id: CLIENT_ID, client_secret: CLIENT_SECRET,
      grant_type: "authorization_code", code, redirect_uri: REDIRECT_URI
    }, { headers: { "Content-Type": "application/json" }});
    res.json(r.data);
  } catch (e) {
    res.status(e.response?.status||500).json(e.response?.data||{error:e.message});
  }
});

module.exports = app;
