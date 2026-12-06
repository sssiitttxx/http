/**
 *  Основной класс приложения
 * */
import TicketForm from './TicketForm.js';
import TicketService from './TicketService.js';
import TicketView from './TicketView.js';

export default class HelpDesk {
  constructor(container, ticketService) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('This is not HTML element!');
    }
    this.container = container;
    this.ticketService = ticketService;

    // переменные которые инициализируются в init()
    this.form = null;
    this.view = null;
    this.deleteModal = null;
    this.deleteId = null;
  }

  init() {
    const list = this.container.querySelector('#ticket-list');
    const modalForm = this.container.querySelector('#modal-form');
    const form = this.container.querySelector('#ticket-form');
    const modalTitle = this.container.querySelector('#modal-title');
    const deleteModal = this.container.querySelector('#modal-delete');

    this.deleteModal = this.container.querySelector('#modal-delete');
    this.view = new TicketView(list);
    this.form = new TicketForm(modalForm, form, modalTitle);

    this.initEvents();
    this.render();
  }

  async render() {
    const tickets = await this.ticketService.getAllTickets();
    this.view.render(tickets);
  }

  initEvents() {
    this.container.querySelector('#btn-add').addEventListener('click', () => {
      this.form.open(null);
    });

    this.form.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = this.form.getData();
      if (!data.name.trim()) {
        alert('Краткое описание не может быть пустым или состоять из одних лишь пробелов!');
        return;
      }

      try {
        if (data.id) {
          await this.ticketService.updateTicket(data.id, data);
        } else {
          await this.ticketService.createTicket(data);
        }
        this.form.close();
        this.render();
      } catch (error) {
        console.error('Ошибка при сохранении:', error);
        alert('Не удалось сохранить тикет. Сервер недоступен.');
      }
    });

    this.view.container.addEventListener('click', async (e) => {
      const ticketEl = e.target.closest('.ticket');
      if (!ticketEl) return;

      const id = ticketEl.dataset.id;
      const action = e.target.dataset.action;

      if (action === 'delete') {
        e.stopPropagation();
        this.deleteId = id;
        this.view.toggleModal(this.deleteModal, true);
      }

      if (action === 'edit') {
        e.stopPropagation();
        const ticket = await this.ticketService.getTicketById(id);
        this.form.open(ticket);
      }
      if (action === 'toggle') {
        const ticket = await this.ticketService.getTicketById(id);
        await this.ticketService.updateTicket(id, { ...ticket, status: !ticket.status });
        await this.render();
      }
      if (!action) {
        const ticket = await this.ticketService.getTicketById(id);
        this.view.showDetails(ticketEl, ticket.description);
      }
    });

    this.container.querySelector('#btn-confirm-delete').addEventListener('click', async () => {
      if (this.deleteId) {
        await this.ticketService.deleteTicket(this.deleteId);
        this.view.toggleModal(this.deleteModal, false);
        this.deleteId = null;
        this.render();
      }
    });
    this.container.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        this.view.toggleModal(e.target.closest('.modal'), false);
      });
    });
  }
}
