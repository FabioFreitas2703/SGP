# SGP — Sistema de Gerenciamento de Projetos



Sistema web desenvolvido para gerenciamento de projetos, tarefas e usuários, com foco na organização, acompanhamento e produtividade.



## Sobre o projeto



O SGP é uma aplicação Full Stack que permite administrar projetos, distribuir responsabilidades, acompanhar prazos e monitorar o andamento das atividades por meio de um painel de controle.



## Funcionalidades



\- Autenticação de usuários com JWT.

\- Cadastro e gerenciamento de usuários.

\- Cadastro, edição e exclusão de projetos.

\- Cadastro, edição e exclusão de tarefas.

\- Associação de tarefas a projetos e responsáveis.

\- Controle de status e prioridades.

\- Acompanhamento de prazos.

\- Dashboard com indicadores e gráficos.

\- Controle de acesso por perfil de usuário.



## Tecnologias utilizadas



### Backend

\- Java 21

\- Spring Boot

\- Spring Security

\- Spring Data JPA

\- Hibernate

\- H2 Database

\- Maven

\- JWT



### Frontend

\- JavaScript

\- React

\- Vite

\- React Bootstrap

\- Axios

\- React Router DOM

\- CSS



## Estrutura do projeto



```text

SGP/

├── backend/

│   ├── src/

│   ├── pom.xml

│   └── mvnw.cmd

│

├── frontend/

│   ├── src/

│   ├── public/

│   └── package.json

│

├── .gitignore

└── README.md

```



## Como executar



### Backend



Entre na pasta:



```cmd

cd backend

```



Execute:



```cmd

mvnw.cmd spring-boot:run

```



O backend estará disponível em:



`http://localhost:8080`



### Frontend



Em outro terminal, entre na pasta:



```cmd

cd frontend

```



Instale as dependências:



```cmd

npm install

```



Execute:



```cmd

npm run dev

```



O frontend estará disponível em:



`http://localhost:5173`



\## Banco de dados



O projeto utiliza H2 Database em memória, configurado para fins de estudo e desenvolvimento.

## Acesso inicial ao sistema

O SGP disponibiliza um usuário administrador padrão para facilitar o primeiro acesso à aplicação.

**Credenciais de acesso:**

| Campo | Informação |
|---|---|
| E-mail | admin@sgp.com |
| Senha | Admin@123 |
| Perfil | Administrador |

**Importante:**
- O administrador possui permissões para gerenciar usuários, projetos e tarefas.
- Recomenda-se alterar a senha padrão após o primeiro acesso.
- Essas credenciais são destinadas exclusivamente ao ambiente de estudo e demonstração.
- Não utilize essas credenciais em ambientes de produção.

## Autor



Desenvolvido por \*\*Fabio Silva\*\*.



Projeto desenvolvido como parte dos estudos e práticas em desenvolvimento Full Stack.



