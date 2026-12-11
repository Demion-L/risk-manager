import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_GRAPHQL_URL || "http://localhost:4000/graphql",
});

const authLink = new SetContextLink((prevContext) => {
  const headers = prevContext.headers || {};

  const user = localStorage.getItem("user");

  return {
    ...prevContext,
    headers: {
      ...headers,
      ...(user ? { "x-user": user } : {}),
    },
  };
});

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
