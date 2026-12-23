// Portuguese (Brazil) text of /privacy and /legal. Not checked by a lawyer; the Italian text is meant to become binding.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { PrivacyText, LegalText } from '../strings/legal';

// Same value as the private `csp` in src/i18n/strings/legal.ts.
const csp = '<code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code>';

export const privacy: PrivacyText = {
  title: 'Privacidade | Octapse',
  description: 'O que o app e o site do Octapse fazem com dados.',
  kicker: 'Privacidade',
  h1: 'Privacidade',
  ledeSimple: 'O que acontece com seus dados, primeiro em palavras simples. O texto completo vem logo abaixo.',
  ledeExpert: 'A política do app e deste site, seguida de como o site a cumpre na prática.',
  aria: 'Política de privacidade',
  draft: 'Rascunho: este texto ainda não foi revisado por um advogado. A versão em italiano será a que vale juridicamente.',
  shortH: 'Em resumo',
  shortLabels: { notes: 'Suas notas ficam com você.', sync: 'A sincronização é escolha sua.', site: 'Este site não guarda nada.', host: 'Uma empresa vê sua visita.', ask: 'Você pode perguntar.' },
  short: {
    notes: 'Elas são arquivos na pasta que você escolhe no celular ou no computador. O app não tem conta e não nos envia nada.',
    sync: 'Só se você ativar a sincronização o app envia suas notas, e somente para o servidor que você informou.',
    site: 'Sem cookies, sem rastreamento, nada salvo no seu dispositivo. O modo escuro e a escolha entre Simples e Especialista são lembrados só enquanto esta aba estiver aberta.',
    host: 'A Cloudflare entrega estas páginas e, por isso, vê seu endereço de internet, como qualquer serviço de hospedagem.',
    ask: 'Escreva para nós para saber quais dados temos sobre você, ou para pedir que sejam corrigidos ou excluídos.',
  },
  shortNote: 'Este resumo ajuda a ler o texto abaixo; o que vale é o texto completo.',
  fullH: 'O texto completo',
  appH: 'Parte 1: o app Octapse',
  app: 'O Octapse não coleta, transmite nem compartilha dados pessoais. Ele não tem conta, análise de uso, publicidade nem relatórios de falhas. Suas notas ficam na pasta que você escolhe; o Octapse lê e grava somente ali, além do seu cache local e das configurações.',
  appFolder: 'No Android, suas notas ficam no armazenamento privado do app ou em uma pasta que você escolher. Para uma pasta que você escolher, o Android exige a permissão “Acesso a todos os arquivos”; o Octapse lê e grava apenas nessa pasta.',
  appNet: 'Algumas partes opcionais podem usar a internet, por exemplo para mostrar a prévia de um link da web. Cada uma fica desligada até você ativá-la e só contata endereços que você permitiu.',
  siteH: 'Parte 2: este site',
  donateHtml: 'Se você decidir doar pela {donate}, o pagamento acontece no site do serviço que você escolher ({services}), não aqui. Esse serviço repassa ao responsável pelo site o que você informar lá, como seu nome, endereço de e-mail, o valor e uma eventual mensagem; o responsável usa esses dados apenas para manter os registros do pagamento exigidos por lei. No site de cada serviço vale a política de privacidade dele.',
  siteHtml: 'Este site não define cookies, não armazena nada no seu dispositivo e não carrega nada de outros sites. A Cloudflare processa seu endereço IP para entregar as páginas e proteger contra ataques (legítimo interesse, art. 6(1)(f) do GDPR); ele é mantido apenas por tempo limitado, como descrevem os termos de privacidade da Cloudflare. As transferências para os EUA se baseiam no EU-US Data Privacy Framework.',
  mail: 'Se você nos escrever por e-mail, usamos seu endereço e sua mensagem apenas para responder e resolver o problema descrito (legítimo interesse, art. 6(1)(f) do GDPR). Se você pedir, nós os apagamos.',
  github: 'Se você relatar algo no GitHub, seu relato e o nome da sua conta ficam públicos lá, e vale a política de privacidade do GitHub.',
  bothH: 'As duas partes',
  controllerHtml: 'Responsável pelo tratamento: {controller}, {contact}.',
  rights: 'Você pode pedir acesso, correção ou exclusão dos seus dados e se opor ao tratamento deles. Também pode apresentar reclamação ao Garante per la protezione dei dati personali.',
  techH: 'Detalhes técnicos',
  techHtml: [
    `Toda página é enviada com ${csp} e <code>frame-ancestors 'none'</code>: o navegador carrega scripts, estilos, fontes, imagens e frames somente deste site.`,
    '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> desativa câmera, microfone e localização.',
    'O tema e a escolha entre Simples e Especialista ficam no <code>window.name</code> da aba: nenhum cookie, nada de <code>localStorage</code> ou <code>sessionStorage</code>, nada gravado em disco, tudo some quando a aba é fechada.',
    'O build falha se alguma página carregar um arquivo de outro host (<code>scripts/check-budget.mjs</code>); o site não tem script de análise de uso nem de rastreamento.',
    'As pastas de exemplo são arquivos zip gerados junto com o site e servidos por ele; baixar uma é uma requisição de página comum.',
  ],
  changed: 'Última alteração:',
  slots: { publisher: 'responsável pelo site', contact: 'endereço de contato', date: 'data' },
  donateLink: 'página de doação',
};

export const legal: LegalText = {
  title: 'Aviso legal | Octapse',
  description: 'Dados do responsável pelo site.',
  kicker: 'Aviso legal',
  h1: 'Aviso legal',
  ledeSimple: 'Todo site precisa informar quem o mantém. Estes são os dados do Octapse.',
  ledeExpert: 'Informações sobre o responsável exigidas pela lei italiana (D.Lgs. 70/2003, art. 7).',
  aria: 'Responsável pelo site',
  draft: 'Rascunho: este texto ainda não foi revisado por um advogado. A versão em italiano (Note legali) será a que vale juridicamente.',
  labels: { publisher: 'Responsável', seat: 'Com sede em', address: 'Endereço', mail: 'E-mail' },
  slots: { publisher: 'responsável pelo site', contact: 'endereço de contato' },
  seat: 'Merano, Tirol do Sul, Itália',
  simpleHtml: 'Uma pergunta sobre o app, ou algo que não funciona? A {support} explica como falar com a gente. O que acontece com seus dados está na {privacy}.',
  expertHtml: 'Proteção de dados: {privacy}. Perguntas e relatos de erro: {support}.',
  links: { privacy: 'página de privacidade', privacyPolicy: 'política de privacidade', support: 'ajuda', supportPage: 'página de ajuda' },
};
