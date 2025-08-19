import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface CalculationRequest {
  numberA: number;
  numberB: number;
}

export interface CalculationResponse {
  sum: number;
  numberA: number;
  numberB: number;
}

export interface UpdateOfferRequest {
  name: string;
  data: {
    numberA: number;
    numberB: number;
  };
  results: {
    sum: number;
  };
}

export interface CreateOfferRequest {
  name: string;
  data: {
    numberA: number;
    numberB: number;
  };
  results: {
    sum: number;
  };
}

export interface OfferDto {
  id: number;
  name: string;
  data: {
    numberA: number;
    numberB: number;
  };
  results: {
    sum: number;
  };
  created_at: string;
  updated_at: string;
}

export const calculateNumbers = async (data: CalculationRequest): Promise<CalculationResponse> => {
  const response = await api.post('/calculate', data);
  return response.data;
};

export const getOffers = async (): Promise<OfferDto[]> => {
  const response = await api.get('/offers');
  return response.data;
};

export const getOffer = async (id: number): Promise<OfferDto> => {
  const response = await api.get(`/offers/${id}`);
  return response.data;
};

export const createOffer = async (data: CreateOfferRequest): Promise<{ message: string; offer: OfferDto }> => {
  const response = await api.post('/offers', data);
  return response.data;
};

export const updateOffer = async (id: number, data: UpdateOfferRequest): Promise<{ message: string }> => {
  const response = await api.put(`/offers/${id}`, data);
  return response.data;
};

export const deleteOffer = async (id: number): Promise<{ message: string }> => {
  const response = await api.delete(`/offers/${id}`);
  return response.data;
};
