/**
 *  Класс для связи с сервером.
 *  Содержит методы для отправки запросов на сервер и получения ответов
 * */
export default class TicketService {
  constructor(url = 'http://localhost:7070') {
    this.url = url;
  }

  // получить все тикеты
  async getAllTickets() {
    try {
      const response = await fetch(`${this.url}?method=allTickets`);
      if (!response.ok) throw new Error('Ошибка сервера');
      return await response.json();
    } catch (e) {
      console.error(e);
      return [];
    }
  }

  //создать тикет
  async createTicket(data) {
    const response = await fetch(`${this.url}?method=createTicket`, {
      method: 'POST',
      headers: { 'Content-type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
    return response.json;
  }

  //обновить (POST)
  async updateTicket(id, data) {
    const response = await fetch(`${this.url}?method=updateById&id=${id}`, {
      method: 'POST',
      headers: { 'Content-type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
    return response.json;
  }

  // удалить GET
  async deleteTicket(id) {
    const response = await fetch(`${this.url}?method=deleteById&id=${id}`);
    return response.status === 204;
  }

  async getTicketById(id) {
    const response = await fetch(`${this.url}?method=ticketById&id=${id}`);
    return await response.json();
  }
}
