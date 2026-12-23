import {useState} from 'react';
import {workspaceApi,type Role} from '../api';
import {Icon} from '../components/Icon';
import {automations,type Automation} from '../data';
import {Head,fail} from './common';

const ROADMAP:[string,string,string][]=[
  ['Atendimento automático pelo WhatsApp','message-circle','Respostas 24h com IA e base de conhecimento.'],
  ['Agendamento e lembretes','calendar','Oferta de horários, confirmação e avisos antes da consulta.'],
  ['Qualificação de leads e CRM','users','Classificação de interesse e atualização automática do funil.'],
  ['Recuperação de oportunidades','repeat-2','Acompanhamento de contatos parados no funil.'],
  ['Avisos de pagamentos pendentes','wallet','Lembretes de vencimento e cobranças em aberto.'],
  ['Resumo de reuniões','mic','Transcrição, decisões e tarefas extraídas de gravações.'],
  ['Organização de documentos','files','Leitura, categorização e conferência de PDFs.'],
  ['Classificação de e-mails','mail','Triagem e sugestão de respostas.'],
  ['Notificações e desempenho','chart-no-axes-combined','Alertas de pedidos e indicadores de produtividade.'],
];

export function Templates({go,onSelect,wid,role}:{wid:string;role?:Role;go:(s:string,sub?:string)=>void;onSelect:(a:Automation)=>void}){
  const [busy,setBusy]=useState(false),[error,setError]=useState('');
  const allowed=role==='owner'||role==='admin'||role==='member';

  async function capture(){
    setBusy(true);
    setError('');
    try{
      const {flow}=await workspaceApi.createFlow(wid,'Captura de clientes por webhook',{
        nodes:[
          {id:'entrada',type:'trigger.webhook',name:'Formulário recebido',config:{},position:{x:36,y:36}},
          {id:'cliente',type:'crm.contact',name:'Salvar cliente no CRM',config:{name:'{{ trigger.name }}',email:'{{ trigger.email }}',source:'Formulário via webhook'},position:{x:296,y:36}},
        ],
        edges:[{from:'entrada',to:'cliente'}],
      });
      go('builder',flow.id);
    }catch(e){
      setError(fail(e));
    }finally{
      setBusy(false);
    }
  }

  return <section className="dashboard-panel">
    <Head eyebrow="BIBLIOTECA" title="Modelos prontos">
      Comece com os fluxos que já funcionam hoje no ambiente local e acompanhe abaixo o que está planejado no roadmap.
    </Head>
    {error&&<div className="alert error" role="alert">{error}</div>}

    <p className="eyebrow" style={{marginTop:26}}>DISPONÍVEIS AGORA</p>
    <div className="int-grid">
      <article className="int-card">
        <header>
          <strong><Icon name="contact"/> Captura de clientes por webhook</strong>
          <span className="badge ok">Disponível</span>
        </header>
        <p>Recebe nome e e-mail por POST autenticado, cadastra ou atualiza o contato no CRM e preserva a etapa comercial.</p>
        <button className="btn primary small" disabled={!wid||!allowed||busy} onClick={()=>void capture()}>
          {busy?'Criando fluxo…':'Criar fluxo de captura'}
        </button>
      </article>
      <article className="int-card">
        <header>
          <strong><Icon name="github"/> GitHub Analytics</strong>
          <span className="badge ok">Disponível</span>
        </header>
        <p>Gera relatórios de commits, issues e pull requests de repositórios públicos com execução manual ou agendada.</p>
        <div className="routine-actions">
          <button className="btn primary small" onClick={()=>go('automations','flows')}>Criar fluxo</button>
          <button className="btn secondary small" onClick={()=>go('automations','github')}>Abrir ferramenta</button>
        </div>
      </article>
    </div>

    <p className="eyebrow" style={{marginTop:34}}>PRÉVIAS INTERATIVAS</p>
    <p className="muted-note">Demonstrações visuais para explorar a experiência antes das integrações externas.</p>
    <div className="int-grid">
      {automations.filter(a=>a.id!=='github').map(a=><article className="int-card" key={a.id}>
        <header>
          <strong><Icon name={a.icon}/> {a.name}</strong>
          <span className="badge sample">Demonstração</span>
        </header>
        <p>{a.description}</p>
        <button className="link-btn" onClick={()=>onSelect(a)} style={{justifySelf:'start'}}>Ver demonstração →</button>
      </article>)}
    </div>

    <details style={{marginTop:34}}>
      <summary className="eyebrow" style={{cursor:'pointer',listStyle:'none'}}>
        ROADMAP PLANEJADO ({ROADMAP.length} IDEIAS) ▾
      </summary>
      <p className="muted-note" style={{marginTop:8}}>
        Automações mapeadas para futuras versões — não exigem configuração agora.
      </p>
      <div className="int-grid" style={{marginTop:14}}>
        {ROADMAP.map(([name,icon,desc])=><article className="int-card" key={name} style={{opacity:0.86}}>
          <header>
            <strong><Icon name={icon}/> {name}</strong>
            <span className="badge">Planejado</span>
          </header>
          <p>{desc}</p>
        </article>)}
      </div>
    </details>
  </section>;
}
