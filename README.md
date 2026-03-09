## Pomodoro React

Aplicação simples de **Pomodoro** feita em **React + TypeScript + TailwindCSS**, com:

- **Timer com 3 modos**: Focus, Short break e Long break.
- **Contagem regressiva** com iniciar/pausar e reset.
- **Lista de tarefas** integrada ao ciclo atual, com adicionar, marcar como concluída e remover.

### Scripts principais

- **Instalar dependências (Bun)**  
  ```bash
  bun install
  ```

- **Subir o projeto em modo desenvolvimento**  
  ```bash
  bun dev
  ```

Se preferir outro gerenciador de pacotes (npm, pnpm, yarn), adapte os comandos conforme o lockfile do projeto.

### Estrutura principal

- `src/App.tsx`: layout principal da página (container, grid, cabeçalho).
- `src/components/Timer.tsx`: componente de timer com modos Focus / Short / Long e controle de estado do cronômetro.
- `src/components/Tasks.tsx`: componente de lista de tarefas (inserção, conclusão, remoção).

### Como usar

1. Escolha um modo de tempo (Focus, Short break ou Long break).
2. Clique em **Iniciar** para começar o ciclo. Use **Pausar** ou **Resetar** quando precisar.
3. No painel de tarefas, adicione atividades que quer focar nesse ciclo.
4. Marque as tarefas como concluídas ou remova-as quando não forem mais necessárias.

