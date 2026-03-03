class CommandHistory {
  stack = [];

  execute(command) {
    command.execute();
    this.stack.push(command);
  }

  undo() {
    const cmd = this.stack.pop();
    cmd?.undo();
  }
}

export const commandHistory = new CommandHistory();