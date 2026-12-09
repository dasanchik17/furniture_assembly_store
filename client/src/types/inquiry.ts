export interface Inquiry {
  category: string;
  quantity: string;
  city: string;
  description: string;
  name: string;
  phone: string;
  date: string;
}
export interface InquiryGateway {
  prepare(data: Inquiry): Promise<{ text: string; sent: boolean }>;
}
