# Guia de Contribuição — SGP

Obrigado pelo interesse em contribuir com o **SGP (Sistema de Gerenciamento de Projetos)**!

Este documento apresenta orientações para quem deseja colaborar com o desenvolvimento, corrigir problemas ou propor melhorias.

## 1. Sobre o projeto

O SGP é um sistema web desenvolvido para gerenciamento de projetos, tarefas e usuários.

O projeto está organizado em duas partes:

- **Backend:** API REST desenvolvida com Java e Spring Boot.
- **Frontend:** Interface web desenvolvida com React e JavaScript.

## 2. Tecnologias utilizadas

### Backend
- Java 21
- Spring Boot 4.1.2
- Spring Data JPA
- Spring Security
- JWT
- Hibernate
- Banco de dados H2

### Frontend
- React
- JavaScript
- Vite
- React Router DOM
- Axios
- React Bootstrap
- CSS

## 3. Pré-requisitos

Antes de executar o projeto, instale:

- Java Development Kit (JDK) 21
- Node.js e npm
- Git
- Visual Studio Code (opcional)

## 4. Configuração do ambiente

Clone o repositório:

```bash
git clone https://github.com/FabioFreitas2703/SGP.git
```

Entre na pasta do projeto:

```bash
cd SGP
```

### Executando o backend

Acesse a pasta:

```bash
cd backend
```

Execute:

```cmd
mvnw.cmd spring-boot:run
```

A API ficará disponível em:

`http://localhost:8080`

### Executando o frontend

Em outro terminal, acesse a pasta:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

O frontend ficará disponível em:

`http://localhost:5173`

## 5. Como contribuir

1. Faça um Fork do repositório.
2. Clone o seu Fork.
3. Crie uma branch para sua alteração.
4. Desenvolva a melhoria ou correção.
5. Teste as alterações.
6. Envie suas modificações.
7. Abra um Pull Request para análise.

Exemplo de criação de branch:

```bash
git checkout -b feat/nova-funcionalidade
```

## 6. Padrão de commits

Utilize mensagens claras e objetivas.

Exemplos:

- `feat: adiciona nova funcionalidade`
- `fix: corrige erro no cadastro de tarefas`
- `docs: atualiza documentação`
- `style: ajusta layout do dashboard`
- `refactor: melhora organização do código`

## 7. Boas práticas

- Mantenha a organização existente das pastas.
- Escreva código claro e legível.
- Evite alterações desnecessárias.
- Teste as funcionalidades antes de enviar contribuições.
- Não inclua senhas, tokens, credenciais ou arquivos de configuração com dados sensíveis.
- Documente alterações importantes.

## 8. Pull Requests

Ao abrir um Pull Request:

- Descreva o objetivo da alteração.
- Informe quais arquivos ou funcionalidades foram modificados.
- Explique como as alterações foram testadas.
- Relacione problemas existentes, quando aplicável.

## 9. Licença

Este projeto está disponibilizado sob a licença MIT.

Consulte o arquivo [LICENSE](LICENSE) para conhecer os termos de utilização.

---

Desenvolvido por **Fabio Silva**.

Projeto SGP — Sistema de Gerenciamento de Projetos.