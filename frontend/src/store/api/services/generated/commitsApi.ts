import { api } from "@/store/api/services/generated/graphApi";
const injectedRtkApi = api.injectEndpoints({
  endpoints: (build) => ({
    getCommitAuthors: build.query<
      GetCommitAuthorsApiResponse,
      GetCommitAuthorsApiArg
    >({
      query: () => ({ url: `/api/v2/commits/authors` }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as api };
export type GetCommitAuthorsApiResponse =
  /** status 200 Successful Response */ GetCommitAuthorsResponse;
export type GetCommitAuthorsApiArg = void;
export type CommitAuthor = {
  author: string;
  commits: number;
};
export type GetCommitAuthorsResponse = {
  authors: CommitAuthor[];
};
export type ValidationError = {
  loc: (string | number)[];
  msg: string;
  type: string;
  input?: any;
  ctx?: object;
};
export type HttpValidationError = {
  detail?: ValidationError[];
};
export const { useGetCommitAuthorsQuery, useLazyGetCommitAuthorsQuery } =
  injectedRtkApi;
