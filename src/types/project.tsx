export type LocalizedText = {
  fr: string;
  en: string;
};

export type EndpointField = {
  name: string;
  type: string;
  required?: boolean;
};

export type Endpoint = {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  label: LocalizedText;
  body?: EndpointField[];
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

export type SchemaRelation = {
  fromTable: string;
  fromField: string;
  toTable: string;
  toField: string;
  type: 'one-to-many' | 'one-to-one' | 'many-to-many';
};

export type PlaygroundData = {
  endpoints: Endpoint[];
  schema: SchemaTable[];
  relations?: SchemaRelation[];
};

export type Project = {
  num: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  tech: string[];
  images: string[];
  seed?: number;
  playground?: PlaygroundData;
};