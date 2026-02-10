import { Request, Response, NextFunction } from 'express';
import axios from 'axios';

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export const analyzeSentiment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/api/sentiment/analyze`, req.body);
    res.json(response.data);
  } catch (error: any) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      next(error);
    }
  }
};

export const predictChurn = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/api/churn/predict`, req.body);
    res.json(response.data);
  } catch (error: any) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      next(error);
    }
  }
};

export const predictConversion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/api/conversion/predict`, req.body);
    res.json(response.data);
  } catch (error: any) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      next(error);
    }
  }
};

export const forecastSales = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/api/forecast/sales`, req.body);
    res.json(response.data);
  } catch (error: any) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      next(error);
    }
  }
};

export const scoreCustomer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/api/scoring/customer`, req.body);
    res.json(response.data);
  } catch (error: any) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      next(error);
    }
  }
};

export const segmentCustomers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/api/scoring/segment`, req.body);
    res.json(response.data);
  } catch (error: any) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      next(error);
    }
  }
};
