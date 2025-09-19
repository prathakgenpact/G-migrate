import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000',
});

export const testOracle = async (creds: any) => api.post('/test-oracle', creds);
export const testSnowflake = async (creds: any) => api.post('/test-snowflake', creds);

export const getObjects = async (payload: {
  schema: string;
  object_type: string;
  oracle_creds: any;
}) => api.post('/get-objects', payload);

export const extractDDL = async (payload: {
  schema: string;
  objects: string[];
  object_type: string;
  oracle_creds: any;
}) => api.post('/extract-ddl', payload);

export const analyze = async (body: any) => api.post('/analyze', body);
export const migrate = async (body: any) => api.post('/migrate', body);
