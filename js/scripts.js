"use strict";

let sliderElement = document.querySelector("#slider");
let buttonElement = document.querySelector("#button");
let sizePassword = document.querySelector("#valor");
let password = document.querySelector("#password");
let containerPassword = document.querySelector("#container-password");
let anoJogo = document.querySelector("#ano-jogo");

let jogoGerado = "";

const jogosFamosos = {
  2024: ["Palworld", "Helldivers 2"], 
  2023: ["Baldurs Gate 3", "Spider-Man 2"],  
  2022: ["Elden Ring", "God of War Ragnarok"],  
  2021: ["Free Fire", "It Takes Two"],  
  2020: ["Among Us", "FIFA 21"], 
  2019: ["Fortnite", "Apex Legends"],  
  2018: ["PUBG Mobile", "Ark Survival"],  
  2017: ["PlayerUnknowns Battlegrounds", "Overwatch"],  
  2016: ["Pokemon GO", "Overwatch"],  
  2015: ["Fallout 4", "Witcher 3"],  
  2014: ["GTA V Online", "Destiny"],  
  2013: ["Minecraft", "Left 4 Dead 2"],  
  2012: ["FIFA 13", "Call of Duty Black Ops 2"],  
  2011: ["Minecraft", "Skyrim"],  
  2010: ["Need for Speed Hot Pursuit", "FIFA 11"],  
  2009: ["Modern Warfare 2", "Left 4 Dead 2"],  
  2008: ["Spore", "FIFA 09"],  
  2007: ["Call of Duty 4", "Need for Speed"],  
  2006: ["Gears of War", "Wii Sports"], 
  2005: ["GTA San Andreas", "World of Warcraft"],  
  2004: ["Half-Life 2", "The Sims 2"],  
  2003: ["Call of Duty", "Warcraft III"],  
  2002: ["Grand Theft Auto Vice City", "Medal of Honor"],  
  2001: ["GTA III", "Halo Combat Evolved"],  
  2000: ["Counter-Strike 1.6", "The Sims"]   
};

sizePassword.innerHTML = sliderElement.value;
sliderElement.oninput = function () {
  sizePassword.innerHTML = this.value;
};

function generatePassword() {
  const ano = sliderElement.value;
  const jogosDoAno = jogosFamosos[ano];
  const jogoAleatorio = jogosDoAno[Math.floor(Math.random() * jogosDoAno.length)];
  
  anoJogo.textContent = ano;
  password.innerHTML = jogoAleatorio;
  containerPassword.classList.remove("hide");
  jogoGerado = jogoAleatorio;
}

function copyPassword() {
  alert(`Jogo famoso de ${sliderElement.value} copiado!`);
  navigator.clipboard.writeText(jogoGerado);
}