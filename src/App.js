import logo from './logo.svg';
import './App.css';
import { useState, useEffect, use } from 'react';


function App() {
  const [cabecalho, setCabecalho] = useState({
    nome: "",
    devocao: "",
    classe: "Mercenario",
    nivel: 1,
  })
  const [estatisticas, setEstatisticas] = useState({
    // P.V(pontos de vida:)
    pv_base : 10,
    pv_total : 0,
    pv_atual : 0,
    // Estamina:
    estamina_base: 5,
    estamina_total : 0,
    estamina_atual : 0,
    // Mana: 
    mana_base : 5,
    mana_total : 0,
    mana_atual : 0
  })
  const [atributos, setAtributos] = useState({
    vigor : 0,
    mente : 0,
    resistencia : 0,
    forca : 0,
    destreza : 0,
    inteligencia : 0,
    fe : 0,
    arcano : 0
  })
  const [elementos, setElementos] = useState({
    ignomancia : 0,
    tenebra : 0,
    aeromancia : 0,
    hydromancia : 0,
    hemomancia : 0,
    geomancia : 0,
    voltaica : 0,
    fotonmancia : 0
  })
  const [pontos, setPontos] = useState({
    //Pontos Atributos
    pontosMaximosAtributos : 0,
    pontosAtuaisNaoAtribuidos : 0,
    pontosBasesAtributos : 40,
    //Pontos Elementos
    pontosMaximosElementos : 0,
    pontosAtuaisNaoAtribuidosElementais : 0,
    pontosBasesDeElemento : 0
  })
  const [pericias, setPericias] = useState({
    //VIGOR
    pontosPericiasVigor : 0,
    esforco : 0,
    carga : 0,
    //MENTE
    pontosPericiasMente : 0,
    intuicao : 0,
    autocontrole : 0,
    sentidos : 0,
    percepcao : 0,
    percepcaoSocial : 0,
    resistenciaMental : 0,
    labia : 0,
    //RESISTENCIA
    pontosPericiasResistencia : 0,
    resistenciaFisica : 0,
    resistenciaDoenca : 0,
    atletismo : 0,
    //FORCA
    pontosPericiasForca : 0,
    corpoACorpo : 0,
    forcaBruta : 0,
    armasPesadas : 0,
    armasMedias : 0,
    //DESTREZA
    pontosPericiasDestreza : 0,
    armasLeves : 0,
    acrobacia : 0,
    furtividade : 0,
    esquiva : 0,
    crime : 0,
    precisao : 0,
    desarmar : 0,
    //INTELIGENCIA
    pontosPericiasInteligencia : 0,
    linguas : 0,
    investigacao : 0,
    engenharia : 0,
    teoriaArcana : 0,
    ciencia : 0,
    analise : 0,
    medicina : 0,
    enganacao : 0,
    //FE
    pontosPericiasFe : 0,
    forcaEspiritual : 0,
    invocacao : 0,
    ocultismo : 0,
    leituraDeRunas : 0,
    duracao : 0,
    //ARCANO
    pontosPericiasArcano : 0,
    resistenciaEfeitos : 0,
    potenciaDeEfeitos : 0,
    encantamento : 0,
    controleDeMana : 0,
    deteccaoDeEfeitos : 0,
  })

  const alterarCabecalho = (campo, e) => {
    if(campo === "nivel" && e < 1) {
      e = 1;
      setCabecalho(prev => ({
        ...prev,
        [campo]: Math.floor(e)
      }));
      return;
    }
    setCabecalho(prev => ({
      ...prev,
      [campo]: e
    }));
  };

  const alterarAtributos = (campo, e) => {
    setAtributos(prev => ({
      ...prev,
      [campo] : Number(e)
    }));
  }

  const setAtributosTodos = (novos) => {
    setAtributos(prev => ({ ...prev, ...novos }));
  };
  const setElementosTodos = (novos) => {
    setElementos(prev => ({ ...prev, ...novos}));
  };

  const alterarEstatisticas = (campo, e) => {
    if(campo === "pv_atual" && e > estatisticas.pv_total){
      e = estatisticas.pv_total;
    } else if (campo === "mana_atual" && e > estatisticas.mana_total){
      e = estatisticas.mana_total;
    } else if (campo === "estamina_atual" && e > estatisticas.estamina_total){
      e = estatisticas.estamina_total;
    }
    setEstatisticas(prev => ({
      ...prev,
      [campo] : e
    }));
  };

  const alterarPontos = (campo, e) => {
    setPontos(prev => ({
      ...prev,
      [campo] : e
    }))
  }

  const alterarElementos = (campo, e) => {
    setElementos(prev => ({
      ...prev,
      [campo] : e
    }))
  }

  //CLASSES
  useEffect(() => {
    if (cabecalho.classe === "Mercenario") {
      setAtributos({
        vigor: 4,
        mente: 2,
        resistencia: 10,
        forca : 5,
        destreza : 5,
        inteligencia: 5,
        fe : 2,
        arcano : 7}
      )
      alterarPontos("pontosBasesDeElemento", 0);
      alterarElementos("fotonmancia", 0);
      alterarElementos("ignomancia", 0);
      alterarElementos("tenebra", 0);
      alterarElementos("hemomancia", 0);
    } else if (cabecalho.classe === "Despojado") {
      setAtributos({
        vigor: 5,
        mente: 5,
        resistencia: 5,
        forca : 5,
        destreza : 5,
        inteligencia: 5,
        fe : 5,
        arcano : 5}
      )
      alterarPontos("pontosBasesDeElemento", 1);
      alterarElementos("fotonmancia", 0);
      alterarElementos("ignomancia", 0);
      alterarElementos("tenebra", 0);
      alterarElementos("hemomancia", 0);
    } else if (cabecalho.classe === "Profano") { 
      setAtributos({
        vigor: 9,
        mente: 3,
        resistencia: 8,
        forca : 8,
        destreza : 7,
        inteligencia: 3,
        fe : 1,
        arcano : 1}
      )
      alterarPontos("pontosBasesDeElemento", 0);
      alterarElementos("fotonmancia", 0);
      alterarElementos("ignomancia", 0);
      alterarElementos("tenebra", 0);
      alterarElementos("hemomancia", 0);
    } else if (cabecalho.classe === "Astrologo") {
      setAtributos({
        vigor: 2,
        mente: 8,
        resistencia: 3,
        forca : 2,
        destreza : 3,
        inteligencia: 10,
        fe : 6,
        arcano : 6}
      )
      alterarPontos("pontosBasesDeElemento", 2);
      alterarElementos("fotonmancia", 0);
      alterarElementos("ignomancia", 0);
      alterarElementos("tenebra", 0);
      alterarElementos("hemomancia", 0);
    } else if (cabecalho.classe === "Missionário") {
      setAtributos({
        vigor: 3,
        mente: 6,
        resistencia: 4,
        forca : 2,
        destreza : 3,
        inteligencia: 6,
        fe : 13,
        arcano : 3}
      )
      alterarPontos("pontosBasesDeElemento", 3);
    } else if (cabecalho.classe === "Guerreiro") {
      setAtributos({
        vigor: 7,
        mente: 2,
        resistencia: 7,
        forca : 8,
        destreza : 5,
        inteligencia: 5,
        fe : 3,
        arcano : 3}
      )
      alterarPontos("pontosBasesDeElemento", 0);
      alterarElementos("fotonmancia", 0);
      alterarElementos("ignomancia", 0);
      alterarElementos("tenebra", 0);
      alterarElementos("hemomancia", 0);
    } else if (cabecalho.classe === "Cavaleiro") {
      setAtributos({
        vigor: 5,
        mente: 3,
        resistencia: 4,
        forca : 7,
        destreza : 7,
        inteligencia: 4,
        fe : 7,
        arcano : 3}
      )
      alterarPontos("pontosBasesDeElemento", 0);
      alterarElementos("fotonmancia", 0);
      alterarElementos("ignomancia", 0);
      alterarElementos("tenebra", 0);
      alterarElementos("hemomancia", 0);
    } else if (cabecalho.classe === "Ladrão") {
      setAtributos({
        vigor: 4,
        mente: 4,
        resistencia: 6,
        forca : 3,
        destreza : 13,
        inteligencia: 4,
        fe : 3,
        arcano : 3}
      )
      alterarPontos("pontosBasesDeElemento", 0);
      alterarElementos("fotonmancia", 0);
      alterarElementos("ignomancia", 0);
      alterarElementos("tenebra", 0);
      alterarElementos("hemomancia", 0);
    } else if (cabecalho.classe === "Assassino") {
      setAtributos({
        vigor: 2,
        mente: 4,
        resistencia: 4,
        forca : 1,
        destreza : 15,
        inteligencia: 4,
        fe : 1,
        arcano : 9}
      )
      alterarPontos("pontosBasesDeElemento", 0);
      alterarElementos("fotonmancia", 0);
      alterarElementos("ignomancia", 0);
      alterarElementos("tenebra", 0);
      alterarElementos("hemomancia", 0);
    }}, [cabecalho.classe])

  //HP
  useEffect(() => {
    const vigorPV = atributos.vigor * 5;
    const pvBase = estatisticas.pv_base;
    const resistenciaPV = atributos.resistencia;
    const forcaPV = Math.floor(atributos.forca/2);
    const levelPV = Math.floor(cabecalho.nivel/2);
    const pv = vigorPV + resistenciaPV + forcaPV + pvBase + levelPV;
    alterarEstatisticas("pv_total", pv);
  }, [atributos, cabecalho.nivel])
  
  //Mana
  useEffect(() => {
    if (cabecalho.classe === "Profano"){
      alterarEstatisticas("mana_total", 0);
    } else {
      const menteMana = atributos.mente * 3;
      const manaBase = estatisticas.mana_base;
      const inteligenciaMana = atributos.inteligencia;
      const feMana = Math.floor(atributos.fe/2);
      const arcanoMana = Math.floor(atributos.arcano/2);
      const levelMana = Math.floor(cabecalho.nivel / 5);
      const mana = menteMana + manaBase + inteligenciaMana + feMana + arcanoMana + levelMana;
      alterarEstatisticas("mana_total", mana);
    }
  }, [atributos, cabecalho.nivel])

  //Estamina
  useEffect(() => {
    const resistenciaEstamina = atributos.resistencia * 3;
    const forcaEstamina = Math.floor(atributos.forca/2);
    const estaminaBase = estatisticas.estamina_base;
    const destrezaEstamina = atributos.destreza;
    const levelEstamina = Math.floor(cabecalho.nivel / 5);
    const estamina = resistenciaEstamina + forcaEstamina + estaminaBase + destrezaEstamina + levelEstamina;
    alterarEstatisticas("estamina_total", estamina);
  }, [atributos, cabecalho.nivel])

  //Pontos de Atributo Maximos
  useEffect(() => {
    const pontosTotaisAtributosNível = Number(cabecalho.nivel) * 1;
    const pontosBases = Number(pontos.pontosBasesAtributos);
    const pontosTotalizados = pontosTotaisAtributosNível + pontosBases + 1;
    alterarPontos('pontosMaximosAtributos', pontosTotalizados);
  }, [cabecalho.nivel])

  //Pontos de Atributo Nao atribuidos
  useEffect(() => {
    const somaAtributos =
      (atributos.vigor) +
      (atributos.mente) +
      (atributos.resistencia) +
      (atributos.forca) +
      (atributos.destreza) +
      (atributos.inteligencia) +
      (atributos.fe) +
      (atributos.arcano) +
      1;

    const restantes = pontos.pontosMaximosAtributos - somaAtributos;

    alterarPontos("pontosAtuaisNaoAtribuidos", restantes);
  }, [atributos, pontos.pontosMaximosAtributos]);

  //Pontos de Elemento nao Atribuidos
  useEffect(() => {
    const pontosTotaisElementosNível = Math.floor(cabecalho.nivel/5);
    const pontosElementaisBases = Number(pontos.pontosBasesDeElemento);
    const pontosTotalizados = pontosTotaisElementosNível + pontosElementaisBases;
    alterarPontos('pontosMaximosElementos', pontosTotalizados);

    const somarElementos =
      Number(elementos.aeromancia) +
      Number(elementos.fotonmancia) +
      Number(elementos.geomancia) +
      Number(elementos.hemomancia) +
      Number(elementos.hydromancia) +
      Number(elementos.ignomancia) +
      Number(elementos.tenebra) +
      Number(elementos.voltaica);

    const restantes = pontos.pontosMaximosElementos - somarElementos;
    alterarPontos("pontosAtuaisNaoAtribuidosElementais", restantes)
  }, [pontos.pontosMaximosElementos, cabecalho.classe, pontos.pontosBasesDeElemento, elementos]);

  return (
    <div>
      <div className="cabecalho-ficha">
        <label>Nome: </label>
        <input value={cabecalho.nome} onChange={(e) => alterarCabecalho("nome", e.target.value)}/>
        <label>Classe: </label>
        <select value={cabecalho.classe} onChange={(e) => alterarCabecalho("classe", e.target.value)}>
          <option value={"Mercenario"}>Mercenario</option>
          <option value={"Astrologo"}>Astrologo</option>
          <option value={"Missionário"}>Missionário</option>
          <option value={"Guerreiro"}>Guerreiro</option>
          <option value={"Cavaleiro"}>Cavaleiro</option>
          <option value={"Ladrão"}>Ladrão</option>
          <option value={"Assassino"}>Assassino</option>
          <option value={"Despojado"}>Despojado</option>
          <option value={"Profano"}>Profano</option>
        </select>
        <label>Nível: </label>
        <input value={cabecalho.nivel} type='number' onChange={(e) => alterarCabecalho("nivel", e.target.value)}/>
        <br/>
        <label>Devoção: </label>
        <input value={cabecalho.devocao} onChange={(e) => alterarCabecalho("devocao", e.target.value)}/>
      </div>

      <div className='status'>
      <label>P.V: </label>
      <input value={estatisticas.pv_atual} type='number' min={0} onChange={(e) => alterarEstatisticas("pv_atual", e.target.value)}/>
      <span>
        / {estatisticas.pv_total}
      </span>
      <br/>
      <label>Estamina: </label>
      <input value={estatisticas.estamina_atual} type='number' min={0} onChange={(e) => alterarEstatisticas("estamina_atual", e.target.value)}/>
      <span>
        / {estatisticas.estamina_total}
      </span>
      <br/>
      <label>Mana: </label>
      <input value={estatisticas.mana_atual} type="number" min={0} onChange={(e) => alterarEstatisticas("mana_atual", e.target.value)}/>
      <span>
        / {estatisticas.mana_total}
      </span>
      </div>

      <div className='atributos-ficha'>
        <h3>Atributos({pontos.pontosAtuaisNaoAtribuidos})</h3>
        <label>Vigor: </label>
        <input type='number' value={atributos.vigor} onChange={(e) => alterarAtributos("vigor", e.target.value)}/>
        <br/>
        <label>Mente</label>
        <input type='number' value={atributos.mente} onChange={(e) => alterarAtributos("mente", e.target.value)}/>
        <br/>
        <label>Resistencia: </label>
        <input type='number' value={atributos.resistencia} onChange={(e) => alterarAtributos("resistencia", e.target.value)}/>
        <br/>
        <label>Força</label>
        <input type='number' value={atributos.forca} onChange={(e) => alterarAtributos("forca", e.target.value)}/>
        <br/>
        <label>Destreza: </label>
        <input type='number' value={atributos.destreza} onChange={(e) => alterarAtributos("destreza", e.target.value)}/>
        <br/>
        <label>Inteligencia: </label>
        <input type='number' value={atributos.inteligencia} onChange={(e) => alterarAtributos("inteligencia", e.target.value)}/>
        <br/>
        <label>Fé: </label>
        <input type='number' value={atributos.fe} onChange={(e) => alterarAtributos("fe", e.target.value)}/>
        <br/>
        <label>Arcano: </label>
        <input type='number' value={atributos.arcano} onChange={(e) => alterarAtributos("arcano", e.target.value)}/>
        <br/>
      </div>

      <div className='elementos-ficha'>
      <h3>Elementos({pontos.pontosAtuaisNaoAtribuidosElementais})</h3>
      <label>Ignomancia: </label>
      <input type='number' value={elementos.ignomancia} onChange={(e) => alterarElementos("ignomancia", e.target.value)}/>
      <br/>
      <label>Tenebra: </label>
      <input type='number' value={elementos.tenebra} onChange={(e) => alterarElementos("tenebra", e.target.value)}/>
      <br/>
      <label>Aeromancia: </label>
      <input type='number' value={elementos.aeromancia} onChange={(e) => alterarElementos("aeromancia", e.target.value)}/>
      <br/>
      <label>Hydromancia: </label>
      <input type='number' value={elementos.hydromancia} onChange={(e) => alterarElementos("hydromancia", e.target.value)}/>
      <br/>
      <label>Hemomancia: </label>
      <input type='number' value={elementos.hemomancia} onChange={(e) => alterarElementos("hemomancia", e.target.value)}/>
      <br/>
      <label>Geomancia: </label>
      <input type='number' value={elementos.geomancia} onChange={(e) => alterarElementos("geomancia", e.target.value)}/>
      <br/>
      <label>Voltaica: </label>
      <input type='number' value={elementos.voltaica} onChange={(e) => alterarElementos("voltaica", e.target.value)}/>
      <br/>
      <label>Fotonmancia: </label>
      <input type='number' value={elementos.fotonmancia} onChange={(e) => alterarElementos("fotonmancia", e.target.value)}/>
      <br/>
      
      </div>
    
      <div className='pericias-ficha'>
        <h2>-----PERICIAS-----</h2>
        <div className='Pericias-Vigor'>
          <h3>---Vigor()---</h3>
          
        </div>
        <div className='Pericias-Mente'>
          <h3>---Mente---</h3>
          
        </div>
        <div className='Pericias-Resistencia'>
          <h3>---Resistencia---</h3>
          
        </div>
        <div className='Pericias-Forca'>
          <h3>---Força---</h3>
          
        </div>
        <div className='Pericias-Destreza'>
          <h3>---Destreza---</h3>
          
        </div>
        <div className='Pericias-Inteligencia'>
          <h3>---Inteligencia---</h3>
          
        </div>
        <div className='Pericias-Fe'>
          <h3>---Fé---</h3>
          
        </div>
        <div className='Pericias-Arcano'>
          <h3>---Arcano---</h3>
          
        </div>
      </div>
    </div>
  );
}

export default App;
