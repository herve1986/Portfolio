export type EndpointField = {
  name: string;
  type: string;
  required?: boolean;
};

export type EndpointResponse = {
  status: number;
  time: string;
  message?: string;
  content: Record<string, unknown>;
};

export type Endpoint = {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  label: string;
  body?: EndpointField[];
  response: EndpointResponse;
};

export type SchemaField = {
  name: string;
  type: string;
  primary?: boolean;
};

export type SchemaTable = {
  name: string;
  fields: SchemaField[];
};

export type PlaygroundData = {
  endpoints: Endpoint[];
  schema: SchemaTable[];
};

export type Project = {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  images: string[];
  seed?: number;
  playground?: PlaygroundData;
};