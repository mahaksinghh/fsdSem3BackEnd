const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const app = express();
const schema = buildSchema(`type Query { message: String, student: Student } type Student { name: String, course: String }`);
const root = { message: () => 'Hello from GraphQL', student: () => ({ name: 'Mahak', course: 'B.Tech' }) };
app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));
app.listen(3004, () => console.log('GraphQL: http://localhost:3004/graphql'));
