/**
 *  Класс для создания формы создания нового тикета
 * */
export default class TicketForm {
  constructor(modal, form, title) {
    this.modal = modal;
    this.form = form;
    this.title = title;
  }
  open(ticket = null) {
    this.form.reset();
    if (ticket) {
      this.title.textContent = 'Изменить тикет';
      this.form.elements.id.value = ticket.id;
      this.form.elements.name.value = tick.name;
      this.form.elements.description.value = ticket.description;
    } else {
      this.title.textContent = 'Добавить тикет';
      this.form.elements.id.value = '';
    }
    this.modal.classList.remove('hidden');
  }

  close() {
    this.modal.classList.add('hidden');
  }
  getData() {
    const formData = new FormData(this.form);
    return {
      id: formData.get('id'),
      name: formData.get('name'),
      description: formData.get('description'),
      status: false,
    };
  }
}
