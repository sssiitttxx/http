

/**
 *  Класс для отображения тикетов на странице.
 *  Он содержит методы для генерации разметки тикета.
 * */
export default class TicketView {
  constructor(container) {
    this.container = container;
  }
  formatDate(timestamp) {
    const date = new Date(timestamp);
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = String(date.getFullYear()).slice(-2);
    const h = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    return `${d}.${m}.${y} ${h}:${min}`;
  }
  render(tickets) {
    if (!tickets || tickets.length === 0) {
      this.container.innerHTML = '<p>Нет тикетов</p>';
      return;
    }
    this.container.innerHTML = tickets
      .map(
        (ticket) => `
      <div class="ticket" data-id="${ticket.id}">
        <div class="ticket-status ${ticket.status ? 'checked' : ''}" data-action="toggle">
          ${ticket.status ? '✓' : ''}
        </div>
        <div class="ticket-name">${ticket.name}</div>
        <div class="ticket-date">${this.formatDate(ticket.created)}</div>
        <div class="ticket-actions">
          <button class="btn-edit" data-action="edit">✎</button>
          <button class="btn-delete" data-action="delete">✕</button>
        </div>
      </div>
    `,
      )
      .join('');
  }

  toggleModal(modal, show) {
    if (show) modal.classList.remove('hidden');
    else modal.classList.add('hidden');
  } 

  showDetails(ticketEl, description) {
    const exsiting = ticketEl.nextElementSibling;
    if(exsiting && exsiting.classList.contains('ticket-details')) {
    exsiting.remove();
    return;
    }
    const details = document.createElement('div');
    details.className = 'ticket-details';
    details.textContent = description || 'Нет описания';
    ticketEl.after(details);
  }
}
