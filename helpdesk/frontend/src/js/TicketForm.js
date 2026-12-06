/**
 *  Класс для создания формы создания нового тикета
 * */
export default class TicketForm {
  constructor(modal, form, title) {
    this.modal = modal;
    this.form = form;
    this.title = title;
    this.status = false;
  }
  open(ticket = null) {
    this.form.reset();
    if (ticket) {
      this.title.textContent = 'Изменить тикет';
      this.form.elements.id.value = ticket.id;
      this.form.elements.name.value = ticket.name;
      this.form.elements.description.value = ticket.description;
      this.status = ticket.status;
    } else {
      this.title.textContent = 'Добавить тикет';
      this.form.elements.id.value = '';
      this.status = false;
    }
    this.modal.classList.remove('hidden');

    setTimeout(() => this.form.elements.name.focus(), 0);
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
      status: this.false,
    };
  }
}
