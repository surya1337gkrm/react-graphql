import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { userTypeDefs, userResolvers } from './schema/index.js';

// const users = [
//   {
//     id: '1',
//     name: 'Surya',
//     age: 28,
//     isPremium: true,
//   },
//   {
//     id: '2',
//     name: 'John',
//     age: 32,
//     isPremium: false,
//   },
// ];

// const typeDefs = `
// type Query{
//     getUsers:[User]
//     getUserById(id:ID!):User
// }
//     type User{
//     id:ID!
//     name:String!
//     age:Int!
//     isPremium:Boolean!
// }
// `;
// const resolvers = {
//   Query: {
//     getUsers: () => {
//       return users;
//     },
//     getUserById: (parent, args) => {
//       return users.find((user) => user.id === args.id);
//     },
//   },
// };

const server = new ApolloServer({
  typeDefs: [userTypeDefs],
  resolvers: [userResolvers],
});
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});
console.log(`server running at ${url}`);
