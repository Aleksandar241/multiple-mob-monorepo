type Codes =
  | 'client-info'
  | 'approvals'
  | 'content'
  | 'userinfo'
  | 'push-notifications';

type BaseUrls = 'authority' | 'passwordChangeApi';

type Endpoint = {
  code: Codes | BaseUrls;
  urlPath: string;
};

export type Endpoints = Endpoint[];

export type PrefixedCodes = `#-${Codes}` | `#-${BaseUrls}`;

export type Options = {
  enabled?: string;
  service?: PrefixedCodes | (string & {});
  baseURL?: PrefixedCodes | (string & {});
};
