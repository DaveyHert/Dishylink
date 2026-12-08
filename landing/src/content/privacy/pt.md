# Política de Privacidade

O Dishylink é um aplicativo de código aberto que monitora o desempenho e a saúde
da sua Starlink. Esta página descreve o que o aplicativo faz com os seus dados.

## O que fica na sua máquina

O Dishylink se comunica diretamente com sua antena e seu roteador pela sua
própria rede local (LAN), inclusive enquanto a janela dele está fechada. Tudo o
que ele mede — taxa de transferência, latência, consumo de energia, obstrução,
interrupções, eventos térmicos, temperaturas dos rádios, listas de
dispositivos — é gravado no armazenamento local da sua máquina e nunca é
transmitido para lugar nenhum. Não há servidor (backend), nem análises, nem
coleta de telemetria por nossa parte. Nós não vemos os seus dados; nunca os
recebemos.

## O recurso opcional "conectar conta"

Se você optar por entrar com a sua própria conta Starlink (a aba "Conta
Starlink"), o aplicativo abre uma janela de login da Starlink e mantém a sessão
resultante apenas no seu dispositivo:

- No desktop, a sessão é guardada no diretório de dados locais do aplicativo,
  criptografada com o chaveiro do seu sistema operacional, quando disponível.
- Na extensão para navegador, a sessão é guardada na área de armazenamento
  própria da extensão, dentro do seu perfil do navegador. Nenhum site e
  nenhuma outra extensão conseguem lê-la. Ela não é criptografada em repouso,
  então qualquer coisa com acesso ao seu perfil do navegador no disco
  conseguiria.
- A sessão é usada exclusivamente para ler os dados do seu próprio plano,
  faturamento e uso diretamente de `starlink.com` em seu nome, e para pausar e
  retomar dispositivos na sua própria rede quando uma regra de rede que você
  configurou exigir isso.
- Ela nunca é enviada para nós nem para terceiros — não temos nenhum servidor
  que poderia recebê-la. Desconectar a conta apaga a sessão guardada.
  Na extensão, desconectar apaga apenas a cópia do Dishylink — o seu próprio
  login em starlink.com no navegador continua conectado.

Este recurso é totalmente opcional. Se você nunca entrar, nenhuma sessão de
conta Starlink é criada ou guardada.

## Terceiros

A única exceção a "nunca sai da sua máquina": o teste de velocidade do
aplicativo mede sua conexão usando a infraestrutura pública de teste de
velocidade da Cloudflare, do mesmo jeito que qualquer teste de velocidade feito
no navegador. Essa requisição não carrega nenhum dado pessoal além do que
qualquer conexão de internet com a Cloudflare já envolve.

## Código aberto

O código-fonte do Dishylink é público, então você mesmo pode verificar tudo o
que está acima — veja o código no [GitHub](https://github.com/DaveyHert/dishylink).

## Alterações

Se um recurso futuro mudar o que sai da sua máquina, este documento será
atualizado antes de esse recurso ser lançado, e qualquer recurso desse tipo
exigirá um consentimento explícito próprio.

## Contato

Dúvidas sobre esta política: hello@dishylink.com
