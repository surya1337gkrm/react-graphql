import './App.css';
import { useQuery, useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client';
import { useState } from 'react';

const GET_USERS = gql`
  query GetUsers {
    getUsers {
      id
      name
      age
      isPremium
    }
  }
`;

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      id
      name
      age
      isPremium
    }
  }
`;

const CREATE_USER = gql`
  mutation CreateUser($name: String!, $age: Int!) {
    createUser(name: $name, age: $age) {
      id
      name
      age
      isPremium
    }
  }
`;

function App() {
  // const { loading, error, data } = useQuery(GET_USERS);

  // if (loading) return <p>Loading...</p>;
  // if (error) return <p>Error: {error.message}</p>;
  // console.log(data);
  const { loading, error, data } = useQuery(GET_USER_BY_ID, {
    variables: { id: '2' },
  });
  const [newUser, setNewUser] = useState({});

  const [createUser] = useMutation(CREATE_USER);

  const handleSubmit = (e) => {
    e.preventDefault();
    createUser({ variables: { name: newUser.name, age: newUser.age } });
    setNewUser({});
  };
  return (
    <>
      <h1>Users</h1>
      <div>
        {/* {data.getUsers.map((user) => (
          <div key={user.id}>
            {user.name} - {user.age} years old -{' '}
            {user.isPremium ? 'Premium User' : 'Regular User'}
          </div>
        ))} */}
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {data && (
          <div>
            {data.getUserById.name} - {data.getUserById.age} years old -{' '}
            {data.getUserById.isPremium ? 'Premium User' : 'Regular User'}
          </div>
        )}
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type='text'
          placeholder='Enter name'
          onChange={(e) =>
            setNewUser((prev) => ({ ...prev, name: e.target.value }))
          }
          value={newUser.name || ''}
        />
        <input
          type='number'
          placeholder='Enter age'
          onChange={(e) =>
            setNewUser((prev) => ({ ...prev, age: Number(e.target.value) }))
          }
          value={newUser.age || ''}
        />
        <button type='submit'>Add User</button>
      </form>
    </>
  );
}

export default App;
