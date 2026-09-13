# Regras de Negócio (Business Rules)

Este documento centraliza as lógicas, validações e regras de negócio essenciais aplicadas no projeto **Escudo Phishing**.

## 1. Contagem de Vítimas (Visitas)

O sistema possui um contador central que representa quantas pessoas abriram o link malicioso simulado.

### Lógica de Prevenção de Fraude / Duplicidade
Para que uma única vítima não contabilize múltiplas visitas indesejadas (seja por *refresh* da página ou cliques seguidos):
- Ao carregar a página pela primeira vez, a aplicação envia um `POST` computando `+1` na contagem.
- Uma chave de segurança é inserida no armazenamento local do navegador (`localStorage` com a chave `escudo-phishing-action-register`).
- Em acessos futuros da mesma máquina/navegador, a presença da chave invalida novos requisições de `POST`, realizando unicamente o método `GET` para descobrir o valor global daquele momento.

## 2. Exibição Visual do Contador

O número de vítimas deve causar impacto visual (medo/conscientização), então a interface obedece a regras restritas de UI para sua exibição:

- **Formatação Mínima (Até 999):** O número precisa ter obrigatoriamente 3 caracteres. (Ex: `0` aparece como `000`, `7` aparece como `007`).
- **Formatação Expandida (A partir de 1000):** O contador se adequa ao tamanho necessário e perde os `0`s à esquerda. (Ex: `1540` exibe todas as 4 casas numéricas).
- **Limite Protetor Visual (Acima de 10.000):** Se a contagem ultrapassar a barreira de 10.000 pessoas, por regras de design e UX, o contador visual congela em `10000+`. Um sinal de `+` é renderizado explicitamente fora das "caixinhas numéricas". 

## 3. Dinâmica Textual do Subtítulo (Extenso)

O subtítulo reativo informa a vítima que ela não foi a única a cair no golpe, criando identificação comunitária.

- É descontada 1 pessoa do valor total recebido pela API (pois 1 se refere à própria pessoa logada, o "Você").
- A quantidade subtraída é repassada a lib `extenso` e escrita na tela: 
  - Ex: Se `total = 124`, o subtítulo exibirá `"Você e outras cento e vinte e três pessoas também abriram este link"`.
- **Exceções Textuais:**
  - Se for o primeiro acesso da base de dados (`total = 1`): `"Você foi a primeira pessoa a abrir este link."`
  - Se houver apenas uma vítima extra (`total = 2`): `"Você e mais uma pessoa também abriram este link."`
  - Se o número exceder 10.000 (`total > 10000`): O script de leitura por extenso é abandonado (para evitar textos maçantes longos) e é adotado o texto fixo: `"Você e mais de dez mil pessoas também abriram este link."`
