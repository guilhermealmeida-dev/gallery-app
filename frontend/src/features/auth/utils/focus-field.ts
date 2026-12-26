// Leva o foco para o campo (pelo atributo "name") — usado para o teclado e o
// leitor de tela irem direto ao primeiro erro do formulário.
export function focusField(form: HTMLFormElement, name: string): void {
  const field = form.elements.namedItem(name);

  if (field instanceof HTMLElement) {
    field.focus();
  }
}
