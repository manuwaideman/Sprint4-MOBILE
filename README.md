# 📱 XP Mobile – Sprint 4  
**Aplicativo Inova Invest**  
Desenvolvido em React Native (Expo) como parte da disciplina **Mobile Development and IoT** da FIAP.  
Este projeto dá continuidade à Sprint 3, com **melhorias de design, login local e refinamento de usabilidade**.

---

## 🧭 Sobre o Projeto  
O app faz parte do *Challenge XP Learn&Invest*, simulando o desenvolvimento de uma solução digital para educação e controle financeiro.  
A proposta é apoiar o investidor iniciante em sua jornada de aprendizado, oferecendo uma visão simples da carteira, ações rápidas e conteúdos educativos.

O projeto foi evoluído da Sprint 3, resultando em uma versão mais estável e apresentável para o **Next FIAP 2025**.

---

## 🎯 Objetivos do Aplicativo
- **Login local persistido** em AsyncStorage (sem dependência do Firebase Auth).  
- **Visão geral da carteira** com gráfico de linha e resumo financeiro.  
- **Ações rápidas:** Novo aporte → Investimentos / Descubra seu perfil → Educação.  
- **Gestão de investimentos:** Adição, edição e exclusão com persistência no Firebase Firestore.  
- **Trilhas de educação:** Links externos para conteúdos financeiros.  
- **Design aprimorado:** Nova logo (Inova Invest), cores mais equilibradas e interface responsiva.  
- **Configurações:** Exibição de informações e botão de logout funcional.

---

## 🧩 Evoluções da Sprint 3 → Sprint 4
| Área | Sprint 3 | Sprint 4 (Melhorias e Next) |
|------|-----------|------------------------------|
| **Login** | Simulação simples com AsyncStorage | Refeito com fluxo persistente e botão de logout |
| **Banco de dados** | Sem persistência | Integração com Firebase (Firestore) |
| **Design** | Layout básico | Novo tema, cores, logo e cards redesenhados |
| **Home** | Conteúdo estático | Dados dinâmicos e botões com navegação funcional |
| **Investimentos** | Apenas mock local | CRUD completo conectado ao Firebase |
| **Educação** | Textos simples | Trilhas e links externos otimizados |
| **README / Evidências** | Sprint 3 | Atualizado com descrição detalhada e novas capturas |

---

## 👥 Integrantes
- **Manoella Herrerias Waideman** – RM 98906  
- **Victor Hugo Andrade** – RM 550996  
- **Gustavo Kawamura Christofani** – RM 99679  
- **Felipe Capriotti** – RM 98460  

---

## ⚙️ Tecnologias Utilizadas
- React Native (Expo)  
- React Navigation (Stack + Bottom Tabs)  
- Firebase (Firestore)  
- AsyncStorage  
- Vector Icons  
- TypeScript  

---

## 🚀 Como executar

1. Clone o repositório:
   ```bash
   git clone  https://github.com/manuwaideman/Sprint4-MOBILE.git
   cd xp-mobile
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o projeto:
   ```bash
   npx expo start
   ```

## 🔑 Credenciais de Teste

Use as credenciais abaixo para acessar o app:

- **E-mail:** `manoella@inova.com`  
- **Senha:** `123456`

Essas credenciais são apenas para simulação local.

---

## ✅ Critérios da Sprint 4

- [x] Login persistido (local)
- [x] Tab Navigation com múltiplas telas
- [x] CRUD de investimentos integrado ao Firebase
- [x] Temas e estilo coeso  
- [x] README evidenciando melhorias da sprint anterior
- [x] Pastas organizadas em src/screens, components, services, assets

---

## Resumo
O projeto evoluiu significativamente entre as Sprints 3 e 4, tornando-se uma aplicação mais completa e próxima de um MVP real.
O foco principal desta entrega foi consolidar o design, reforçar a persistência de dados e preparar o aplicativo para apresentação no Next FIAP 2025.
