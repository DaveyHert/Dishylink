# Registro de alterações

Todas as mudanças relevantes do Dishylink estão documentadas aqui.

## [1.4.0] - 2026-12-23

### Redes Wi-Fi

- As configurações do Roteador agora gerenciam suas redes Wi-Fi, com as mesmas
  opções do aplicativo oficial da Starlink: nome, senha, Separar redes de
  2,4 / 5 GHz, Rede oculta, Modo de rede (Padrão, Convidados ou Automático) e
  sub-rede. É possível adicionar redes e excluir qualquer uma, exceto a
  principal. Depois de salvar, o Dishylink faz a contagem regressiva da recarga
  do Wi-Fi e confirma se o roteador mostra a alteração. (#110)

### Disponibilidade

- O novo painel Disponibilidade e SLA mostra sua disponibilidade, o número de
  interrupções, o tempo médio entre falhas e o tempo médio de recuperação, com
  um calendário de 12 meses da qualidade diária da conexão. A disponibilidade é
  medida a partir das interrupções da Starlink, no tempo em que o gravador de
  histórico esteve em execução. (#94)
- O gravador de histórico agora mantém 12 meses contínuos de registros por
  minuto.

### Pausar dispositivos

- "Pausar tudo" pausa todos os dispositivos da rede de uma vez e permite
  escolher quais dispositivos entram na pausa. (#106)
- A pausa agendada bloqueia os dispositivos escolhidos durante a noite ou nos
  dias que você definir, e aparece como uma regra que você pode editar ou
  excluir em Regras. (#106)
- Nenhuma das duas pausa o computador em que o Dishylink está sendo executado.
- Excluir uma regra sempre pede confirmação antes.

### Encontrar a antena e o roteador

- O endereço da antena pode ser alterado em Configurações, para uma Starlink
  Mini ligada por cabo atrás de outro roteador. As duas configurações de
  endereço têm um botão Redefinir.
- Quando o aplicativo da Starlink tira o roteador de 192.168.1.1, o Dishylink o
  encontra nas outras sub-redes da Starlink sem que você precise informar o novo
  endereço. (#120)
- No Docker, `HOST_LAN_IP` pode incluir o tamanho do prefixo, para que um
  roteador que mudou de endereço também seja encontrado. (#120)

### Mais rápido e mais leve

- O aplicativo para desktop usa muito menos CPU e memória quando está ocioso.
  (#114)
- Quando o roteador para de responder, o Dishylink passa a consultá-lo com menos
  frequência em vez de acumular requisições, e volta ao ritmo normal assim que
  ele responde. As requisições à antena e ao roteador desistem após 10
  segundos. (#114, #116, #125)
- A janela não acumula mais memória enquanto fica oculta. (#118)
- Fechar o painel Rede ou Configurações libera o histórico de dispositivos e
  encerra as requisições ao roteador, mesmo quando ele é fechado antes de elas
  terminarem. (#119, #121)
- O gravador de histórico grava cerca de um décimo do que gravava em disco.
  (#115)

### Correções

- O instalador do Windows ARM64 não deixa mais de fora o Dishylink.exe e seus
  arquivos. (#87)
- Um ciclo de faturamento sem uso de dados mostra "Nenhum dado usado neste ciclo
  de faturamento" em vez de um gráfico vazio.
- Deixar o cursor parado sobre um gráfico enquanto as leituras mudam não derruba
  mais o painel. (#117)

## [1.3.1] - 2026-11-02

### Correções

- O Dishylink não fica mais lento em redes movimentadas. A lista de eventos só
  desenha o que está na tela e deixou de redesenhar a cada segundo, então um
  registro com centenas de trocas de banda Wi-Fi não custa nada enquanto fica
  parado ali.
- Manter o login na Starlink voltou a funcionar. A Starlink agora envia o token
  de login em partes; o Dishylink guardava só uma delas e era desconectado na
  abertura seguinte. Agora ele guarda todas as partes e salva cada renovação.

### Alinhamento

- O mostrador Inclinação marca a inclinação ideal da antena com uma linha
  tracejada, que é a meta da recomendação de inclinação. (#86)

### Outras mudanças

- A extensão do navegador agora aparece como "Dishylink: Starlink Desktop App
  (Unofficial)".
- O aviso de atualização no menu Suporte e mais abre dishylink.com, onde você
  escolhe o download certo para o seu computador.
- O README explica como abrir o aplicativo para Mac pela primeira vez, já que ele
  ainda não é assinado com um Apple Developer ID.

## [1.3.0] - 2026-10-23

### Idiomas

- O Dishylink agora está disponível em inglês, espanhol, francês, alemão e
  português. Escolha um em Configurações › Aplicativo; a escolha vale também
  para as notificações e a barra de menus. (#72)

### Relatórios post-mortem de interrupções

- Quando uma interrupção termina, o gravador de histórico resume os cinco
  minutos anteriores: latência, taxa de transferência, derretimento de neve, a
  causa informada pela própria antena e qualquer superaquecimento durante a
  interrupção. Abra o relatório clicando na interrupção no registro de eventos e
  copie-o como texto ou JSON para compartilhar. Os relatórios ficam guardados
  por 30 dias. (#28)

### Formato de hora

- Configurações › Aplicativo tem uma opção de formato de hora: Automático, 12
  horas ou 24 horas. Automático segue o seu idioma. A escolha vale para todos os
  horários do aplicativo. (#84)

### Registro de eventos

- Passar o cursor sobre o horário de um evento mostra a data. (#36)
- Uma troca de banda mostra o dispositivo e as bandas que ele deixou e em que
  entrou. Clicar no dispositivo o abre no painel Rede. (#80)
- O ponto de cada evento tem a mesma classificação de Interrupção, Degradado ou
  Info que os seus detalhes, e as linhas ficam alinhadas qualquer que seja a
  largura de cada horário. Uma interrupção de ping, de downlink ou desconhecida
  com menos de oito segundos é classificada como Degradado. (#82)

### Outras novidades

- Depois de uma atualização, o Dishylink mostra as novidades uma vez, em uma
  nota da versão.

### Correções

- A redefinição de fábrica da antena em Configurações › Starlink voltou a
  funcionar. A antena respondia com "Unimplemented". (#83)
- O movimento irregular dos gráficos agora está estável: os gráficos não
  redesenham mais seus pontos antigos a cada segundo. (#69)
- Um endereço do roteador salvo em Configurações chega ao diagnóstico do
  roteador sem precisar recarregar. (#79)
- A legenda da latência fica em uma só linha em larguras menores. (#53)

## [1.2.0] - 2026-09-18

### Uso por dispositivo

- O Dishylink não atribui mais as próprias consultas ao dispositivo em que é
  executado. Ele mede quanto custa a sua própria coleta e desconta esse valor
  antes de armazenar um número, então a máquina em que você o executa mostra o
  uso que você fez, não o uso de ficar monitorando. As consultas de satélite
  também deixaram de ser contadas contra ela, e as linhas armazenadas mantêm
  seus valores brutos.
- O aviso de que o número de um dispositivo ainda inclui as consultas do
  próprio Dishylink agora só aparece onde você pode fazer algo a respeito.

### Regras de rede

- Um dispositivo cabeado agora é identificado como tal no seletor de regras. O
  roteador não mantém contadores de bytes para clientes cabeados, então uma
  franquia de dados não tem o que medir ali. Ainda é possível limitar as horas
  com um horário ou um temporizador.
- O seletor lista todos os dispositivos da rede, não só os que têm registro de
  uso.
- Uma regra, ou o lugar de um dispositivo em um grupo, não se perde mais
  enquanto o dispositivo está ausente. A ausência estava sendo interpretada como
  exclusão. Uma regra termina quando você exclui a regra ou o registro do
  dispositivo.
- Um dispositivo cujos registros foram mesclados volta a abrir o seu próprio
  limite, em vez de um vazio.

### Latência

- Histórico de qualidade de latência, com histogramas por minuto e um painel
  próprio. (#34)

### Desktop, navegador e hospedagem

- O ícone da barra de menus do macOS pode combinar com o resto da barra de
  menus, ou ficar oculto para que só a leitura da taxa apareça. (#38)
- Abrir o Dishylink quando ele já está em execução traz a janela aberta para a
  frente em vez de falhar. (#43)
- Os nós mesh podem ser renomeados na aba Nós.
- O painel web e o gravador de histórico são distribuídos como imagens Docker.
  (#16)
- O Dishylink agora está na loja Edge Add-ons.

### Outras novidades

- O Dishylink pergunta uma vez se você gostaria de avaliá-lo e, separadamente,
  se gostaria de ajudar a financiá-lo. "Talvez mais tarde" traz a pergunta de
  volta em dois dias, "Não perguntar novamente" a encerra, e atender a qualquer
  um dos pedidos a encerra de vez.

### Correções

- O gravador de histórico não tropeça mais no próprio diretório de dados quando
  uma segunda cópia é iniciada dentro do mesmo processo.

## [1.1.0] - 2026-08-22

### Regras de rede

- Aplique uma regra a um único dispositivo, ou a um grupo deles, em uma de três
  formas: um **limite** que pausa quando uma quantidade definida de dados é
  usada, um **horário** que pausa fora das horas que você definir, ou um
  **temporizador** que pausa quando uma contagem regressiva termina.
- Um limite pode ser diário, semanal, mensal, personalizado, pelo ciclo de
  faturamento da Starlink ou único. Em um grupo, a franquia é compartilhada
  entre os dispositivos ou aplicada a cada um deles separadamente.
- Um horário comporta várias janelas, então "das 16h às 20h nos dias úteis, das
  9h às 21h no fim de semana" é uma regra só, e não duas. As janelas valem em
  dias da semana escolhidos ou entre datas escolhidas, podem passar da
  meia-noite e mantêm as horas que você definiu durante uma mudança de horário
  de verão.
- Um temporizador faz a contagem regressiva a partir do momento em que você o
  salva, e dura no máximo 24 horas.
- Os dispositivos são pausados automaticamente quando uma regra se esgota, e
  liberados quando o próximo ciclo começa.
- O consumo de um dispositivo é transferido corretamente quando o limite é
  editado no meio do ciclo, e sobrevive a uma reinicialização do aplicativo ou
  da antena sem contagem dupla.
- Agora são mantidos seis meses de histórico de uso por dispositivo.
- Um dispositivo sob uma regra fica marcado na lista da rede, e a regra e seu
  status podem ser acessados nos detalhes do dispositivo.
- Valores de um terabyte ou mais agora são mostrados em TB.

### Conta Starlink e controle pela nuvem

- Vincule uma conta Starlink para ler a lista de clientes, a configuração da
  antena e os nomes dos dispositivos pela nuvem quando a rede local não
  consegue fornecê-los, com nova tentativa automática e alternância entre
  servidores de borda se um deles parar de responder.
- Renomeie e pause dispositivos pela conta vinculada, inclusive pela extensão do
  navegador.
- O Dishylink se recusa a pausar o dispositivo em que está sendo executado, a
  partir de qualquer rede.

### Modo bypass

- Ative e desative o modo bypass do roteador pelo aplicativo.
- Um roteador em bypass é reconhecido como em bypass, e não como ausente, então
  os painéis dizem isso claramente e o seu silêncio na rede não gera alerta.

### Configuração do roteador

- Altere a sub-rede e os servidores DNS do roteador.
- Acesse e gerencie um roteador que não está no endereço padrão 192.168.1.1.
- Faça a redefinição de fábrica do roteador. Um roteador em bypass não responde
  nada na rede local, então a redefinição passa pela conta vinculada.

### Outras novidades

- Redefinição de fábrica da antena, protegida pela mesma confirmação em duas
  etapas usada no roteador.
- O estado de atualização de software pendente da antena e do roteador agora
  aparece no painel.
- Um seletor de horário para a programação de repouso.
- Leitura da taxa ao vivo na barra de menus do macOS, exibida por padrão.
- Os ícones de gravidade (informação/aviso/erro) agora compartilham um único
  componente e uma única escala de cores em todo o aplicativo.
- Escolha o que o indicador da barra de ferramentas da extensão do navegador
  conta: todos os alertas, só as falhas que um dispositivo informou sobre si
  mesmo, ou nada. Estar longe da sua Starlink é indistinguível de um dispositivo
  que falhou, então a opção do meio deixa os dois de fora.

### Correções

- O aplicativo para desktop não mostra mais "A JavaScript error occurred in the
  main process" quando a rede cai de repente: ao acordar do repouso, ao
  conectar uma VPN ou quando o roteador é colocado em bypass. Falhas que não são
  perda de conexão continuam aparecendo exatamente como antes.
- Uma alteração no roteador que expirou não afirma mais que a Starlink a
  rejeitou. Nada respondeu, o que não é o mesmo que uma recusa.
- Um kit sem roteador Starlink não informa mais "O roteador não está
  respondendo". Não há nada a alcançar, então o silêncio não é anunciado, não
  conta no sino e não é registrado como interrupção. A verificação continua
  aparecendo na lista Status, já que não foi executada.
- Requisições de outras origens às rotas da nuvem são rejeitadas.
- O gravador de histórico só é servido para a máquina em que é executado.
- Layout do painel: mais espaço abaixo da última linha, uma janela padrão mais
  larga, contraste mais estável dos botões secundários nos dois temas e um botão
  de renomear que mantém a largura enquanto um salvamento está em andamento.
