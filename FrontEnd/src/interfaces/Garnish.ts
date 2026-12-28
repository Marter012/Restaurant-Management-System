export interface Garnish {
  id: string;
  name: string;
  status: boolean;
}

export interface GarnishPayload {
  name: string;
  status?: boolean;
}
