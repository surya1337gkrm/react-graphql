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

const posts = [
  {
    id: '1',
    content: 'This is the first post',
    tags: ['tech', 'programming'],
    author: '1',
  },
  {
    id: '2',
    content: 'This is the second post',
    tags: ['travel', 'vacation'],
    author: '2',
  },
];

export const userTypeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    age: Int!
    email: String!
    isPremium: Boolean!
    posts:[Post]!
  }
  type Post{
    id:ID!
    content:String!
    tags:[String!]!
    author: User!
  }
  type Query {
    getUsers: [User]
    getUserById(id: ID!): User
    getPosts:[Post]
    getPostById(id:ID!): Post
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
    getPosts: () => {
      return posts;
    },
    getPostById: (parent, args) => {
      return posts.find((post) => post.id === args.id);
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
  User: {
    posts: (parent) => {
      return posts.filter((post) => post.author === parent.id);
    },
  },

  Post: {
    author: (parent) => {
      return users.find((user) => user.id === parent.author);
    },
  },
};
