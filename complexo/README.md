# Complexo Voltrix — Multiplayer Online (v2, fundido no jogo atual)

Versão jogável com **sala por código dentro do próprio jogo**: policial
contra bandido, cada um no seu celular, na versão atual do Complexo
Voltrix (missões de refém/carga, lojinha, granada de fumaça, kit
médico, Morro à Noite com lanterna/laser, visual novo). O botão
**MULTIPLAYER ONLINE** do menu abre a tela da sala — não é mais link
externo. O modo solo continua igual; o multiplayer é um modo separado.

## O conserto da queda de conexão

Na versão anterior a sala dependia só do **Supabase Free**, que pausa o
projeto depois de ~7 dias sem atividade de banco (broadcast/presença
não conta). Foi o que derrubou a sala: "conexão caiu" e lados 0/0.

Agora a sala usa **três caminhos ao mesmo tempo**, sem depender de
nenhum sozinho:

1. broker **MQTT público gratuito** (EMQX) via WebSocket seguro
   (`wss://broker.emqx.io:8084/mqtt`);
2. segundo broker **MQTT público gratuito** (HiveMQ), de reserva
   (`wss://broker.hivemq.com:8884/mqtt`);
3. **Supabase Realtime** (se o projeto estiver acordado, ajuda; se
   estiver pausado, não atrapalha — tenta de novo com espera crescente).

Cada celular conecta em todos os caminhos que conseguir, manda cada
mensagem em todos os que estiverem de pé e ignora duplicata (cada
mensagem tem um id único). Assim os dois celulares se veem se tiverem
**qualquer caminho em comum** — não importa se um pegou um broker e o
outro pegou outro, nem se o Supabase estiver pausado.

Além disso:

- **Presença por heartbeat**: cada jogador avisa "tô aqui" a cada 2s;
  quem ficar mais de 6,5s sem avisar some da lista. O MQTT ainda tem
  "testamento" (last will) pra avisar a queda na hora.
- **O próprio jogador aparece na lista na hora** de criar/entrar na
  sala, antes de qualquer sincronização (era o bug do 0/0).
- **Reconecta sozinho** se cair no meio, sem apagar a sala nem o
  código; mensagem importante (início, dano, morte, granada) fica
  guardada e é reenviada quando a conexão volta.
- A tela da sala mostra o estado em português simples: "● conectando…"
  ou "● sala pronta · conexão: MQTT + MQTT reserva" (diz qual caminho
  está segurando a sala). No meio da partida, queda e volta aparecem
  como aviso na tela.

## Como jogar

1. No menu, toca **MULTIPLAYER ONLINE**.
2. Escreve teu nome, escolhe o lado (**🔵 Policial** ou **🔴 Bandido**).
3. Um cria a sala (**CRIAR SALA**) e manda o **código de 6
   letras/números** pros amigos (tem botão Copiar). Os outros digitam
   o código e tocam **ENTRAR**.
4. A lista mostra quem está em cada lado. Quando tiver pelo menos 1
   policial e 1 bandido, o **dono da sala** toca **INICIAR PARTIDA** e
   todo mundo entra junto.
5. Policial nasce na rua invadindo; bandido nasce na laje do topo
   defendendo. Primeiro lado a **15 abates** vence. Quem cai volta em
   3s no ponto do seu lado, com vida/munição cheias e 2s de proteção.

Regras que valem na partida:

- **Sem fogo amigo** (tiro e granada não machucam o próprio lado;
  companheiro nem entra na mira).
- Sem IA, sem equipe e sem missão no online: quem joga são as pessoas
  da sala. Fumaça e kit médico valem pros dois lados; granada
  explosiva continua só do policial, igual ao solo.
- A arma é a escolhida no menu principal e o **mapa (dia/noite) é o
  que o dono da sala escolheu** lá — vale pra sala toda (lanterna/
  laser da noite é escolha de cada um). Ao sair da sala, teu mapa
  volta ao que tu tinha escolhido.
- Todo mundo igual no online: vantagem da lojinha (dano, recarga,
  carregador, vidas extras) não vale na sala e moeda não ganha online.
- Placar dos dois lados no topo, nome e barra de vida sobre cada
  jogador, companheiros no minimapa com contorno branco, feed de
  abates no canto.
- Pausar pausa só o teu celular — teu boneco fica parado pros outros
  (e pode tomar tiro parado).
- Quem entra com a partida já rolando entra direto no jogo. Se o dono
  sair, o jogador mais antigo vira dono e pode reiniciar.
- Sala aguenta até **12 jogadores** (na prática o celular agradece
  salas menores).

## Como funciona (técnico)

- Sem servidor de jogo: cada celular manda posição/rotação/vida/lado/
  arma **~10x por segundo** (em cada caminho de pé); os outros
  desenham o boneco (policial azul de capacete, bandido urbano) com
  interpolação, animação de andar e arma na mão.
- Tiro: quem atira detecta o acerto no boneco remoto (mesmo raycast
  do solo, com dano por arma/headshot/distância) e manda o dano;
  **quem foi atingido confirma no próprio aparelho** (valida lado,
  proteção de respawn e teto de dano) e devolve a confirmação — abate
  e placar só contam com confirmação. Morte é anunciada pra sala toda
  (com trava contra duplicata) e o placar do dono sincroniza quem
  entrou atrasado (nunca anda pra trás).
- Tiros, granadas explosivas e de fumaça dos outros aparecem
  (traçante, clarão, som perto, explosão, nuvem).
- `config.js` guarda os brokers MQTT e a URL/chave **anon pública** do
  Supabase (feita pra ficar no site). Nunca colocar `service_role`.
- Bibliotecas por CDN: `mqtt@5` e `@supabase/supabase-js@2`
  (jsDelivr). Three.js é local em `assets/three.min.js`.
- Leve pro celular: sem fullscreen automático, a tela gira sozinha
  igual ao solo, qualidade automática mantida, sem IA na partida.

## Arquivos

- `index.html` — jogo completo atual (solo + multiplayer fundido).
- `config.js` — brokers MQTT + configuração pública do Supabase.
- `assets/three.min.js` — Three.js (arquivo separado, cache do navegador).
- `../teste-mp.js` — teste automatizado (fora da pasta publicada):
  `node teste-mp.js` roda o bloco multiplayer real do `index.html`
  em clientes simulados, com Supabase pausado, broker fora, queda e
  reconexão, etc. Último resultado: **52/52**.

Pra publicar: subir `index.html`, `config.js` e `assets/three.min.js`
no GitHub Pages (ou qualquer hospedagem estática) e mandar o link.
Precisa de internet nos celulares (brokers e bibliotecas vêm da rede).

## Limites honestos

- **Não testado ainda em dois celulares reais** — o ambiente de
  construção não alcança os brokers nem o Supabase, então a conexão
  de verdade só se confirma no primeiro teste com dois aparelhos.
  O que foi testado: sintaxe de todo o JS, IDs únicos, hooks
  conferidos um a um contra a versão atual e a lógica completa da
  partida com clientes simulados (52/52), incluindo Supabase pausado,
  broker principal fora, queda/reconexão e mensagem guardada.
- Broker público gratuito é **compartilhado com o mundo**: sem conta
  nem senha, quem souber/adivinhar o código da sala pode entrar ou
  escutar. É pra jogar com amigos, não é sala privada de verdade.
  Se um broker público sair do ar ou limitar uso, os outros caminhos
  seguram; se os três caírem ao mesmo tempo, a sala espera reconectar.
- É **confiança entre amigos**: sem servidor autoritativo, um jogador
  adulterando o próprio aparelho poderia trapacear (o dano tem teto e
  validação de lado, mas não há anti-cheat de verdade).
- A posição dos outros chega ~10x/s com interpolação — em internet
  ruim o boneco pode dar umas escorregadas; tiro é confirmado pelo
  alvo, então latência alta pode fazer um acerto "não contar" se o
  alvo já morreu/saiu. Celular com a tela apagada/app em segundo plano
  para de avisar presença e some da sala depois de ~6,5s (volta
  sozinho ao reabrir, pelo heartbeat).
