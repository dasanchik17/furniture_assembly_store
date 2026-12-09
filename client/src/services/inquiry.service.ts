import type { InquiryGateway } from '../types/inquiry';

// Replace this adapter with an Express API implementation after client approval.
export const demoGateway: InquiryGateway = {
  async prepare(d) {
    const lines = [
      'Запрос на сборку мебели',
      `Мебель: ${d.category}`,
      `Населённый пункт: ${d.city}`,
    ];
    if (d.description.trim()) lines.push(`Задача: ${d.description.trim()}`);
    if (d.quantity) lines.push(`Количество: ${d.quantity}`);
    if (d.name.trim()) lines.push(`Имя: ${d.name.trim()}`);
    if (d.phone.trim()) lines.push(`Телефон: ${d.phone.trim()}`);
    if (d.date) lines.push(`Желаемая дата: ${d.date.split('-').reverse().join('.')}`);
    return { sent: false, text: lines.join('\n') };
  },
};
