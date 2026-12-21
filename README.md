# ⚡ Voltrix Arena RA — Laser Tag

Laser tag na vida real, identidade Voltrix: a câmera do celular mostra
sua casa/quintal, o jogador de verdade aparece na sua frente e você
atira nele. **Sem robô e sem boneco virtual no RA.** Cada jogador no
seu celular, na mesma sala por código de 6 letras/números, sem login.

Publicado: https://voltrix-27.github.io/jogo-de-tiro-ra/

## Modos

- **⚔️ Todos contra todos** — 2 a 4 jogadores, último de pé vence.
- **👥 Equipes 3x3** — até 6 jogadores, time azul x vermelho, sem fogo amigo.
- **🛸 Solo drones** — treino separado, ondas de drones na câmera.

Vida: **500** pra todo mundo. SCAR 3D com red dot (55 tiros, reserva
infinita), pistola antiga 3D (8 tiros), ⇄ TROCAR ARMA, MIRAR, ATIRAR,
RECARREGAR e menu de pausa — os mesmos aprovados.

## Como jogar

1. Um jogador escolhe o modo, toca em **CRIAR / ENTRAR NA SALA →
   CRIAR SALA** e manda o código pros amigos.
2. Cada amigo abre o mesmo link, digita o código e entra. Em equipes,
   cada um escolhe 🔵 azul ou 🔴 vermelho.
3. Antes de começar, fiquem **de frente um pro outro** e toquem em
   **🎯 CALIBRAR**. Depois podem se mover: chegar perto, ficar longe,
   se esconder atrás de objeto real (geladeira, parede, armário).
4. O dono da sala toca **▶ INICIAR PARTIDA**. Aponte a câmera pro
   jogador de verdade e atire. Quem zerar a vida sai; último de pé
   (ou último time de pé) vence.

## Como o acerto é calculado (honesto)

Não sai laser de verdade do celular. O tiro leva a **direção da
bússola/giroscópio** de quem atirou pelo Supabase Realtime, e o
celular atingido confere se aquela direção aponta pra ele. Por isso a
calibração de frente um pro outro importa, e aparelho sem bússola não
registra acerto (o jogo avisa). Não há reconhecimento automático de
objeto real: se esconder atrás da geladeira funciona porque você sai
da linha de mira de verdade.

Sincronização: Supabase Realtime (projeto `jogo-de-tiro-ra`, Free,
São Paulo), canal `sala-{código}`, presença + broadcast, sem tabela.
Chave pública `anon` no `config.js` (nunca a `service_role`).

Jogue em local privado e seguro, sem correr olhando pra tela.
