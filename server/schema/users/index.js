const users = [
  {
    id: '1',
    name: 'Surya',
    age: 28,
    email: 'surya@example.com',
    isPremium: true,
  },
  {
    id: '2',
    name: 'John',
    age: 32,
    email: 'john@example.com',
    isPremium: false,
  },
];

export const userTypeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    age: Int!
    email: String!
    isPremium: Boolean!
  }
  type Query {
    getUsers: [User]
    getUserById(id: ID!): User
  }
    type Mutation {
    createUser(name: String!, age: Int!): User}
`;

export const userResolvers = {
  Query: {
    getUsers: () => {
      return users;
    },
    getUserById: (parent, args) => {
      return users.find((user) => user.id === args.id);
    },
  },
  Mutation: {
    createUser: (parent, args) => {
      const newUser = {
        id: String(users.length + 1),
        name: args.name,
        age: args.age,
        email: `${args.name.toLowerCase()}@example.com`,
        isPremium: false,
      };
      users.push(newUser);
      return newUser;
    },
  },
};
