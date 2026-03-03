Usually in the backend code, when we need to import something we use require('...') syntax
To be consistent with the FE, we can make use of module style structure in the backend ny
enabling it through the package.json file.

When creating the project, either change type to module in pacakge.json
(or) 
run this command `npm init --yes ; npm pkg set type="module"`

### For Server
install @apollo/server and graphql
then in the server.js file, start with creating a new ApolloServer instance

--- 
`const server = new ApolloServer({})` takes 2 arguments
- typeDefs: the schema that defines the types and queries of the API
- resolvers: the functions that define how the API responds to queries and mutations`
---

startStandaloneserver starts the graphql server

on FE:
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';

const client = new ApolloClient({
  link: new HttpLink({ uri: 'http://localhost:4000' }),
  cache: new InMemoryCache(),
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </StrictMode>,
);

---

import { useQuery, useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client';

---

useQuery(GET_USER_BY_ID, { variables: { id: '1' } })