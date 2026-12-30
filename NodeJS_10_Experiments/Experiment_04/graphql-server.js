const express = require("express");
const { buildSchema } = require("graphql");
const { graphqlHTTP } = require("express-graphql");
const app = express();

const students = [
  { id: "1", name: "Asha", age: 21 },
  { id: "2", name: "Ravi", age: 22 }
];

const schema = buildSchema(`
  type Student { id: ID!, name: String!, age: Int! }
  type Query {
    hello: String
    students: [Student]
    student(id: ID!): Student
  }
`);

const root = {
  hello: () => "Hello from the GraphQL API!",
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id)
};

app.use("/graphql", graphqlHTTP({ schema, rootValue: root, graphiql: true }));
app.listen(4000, () => console.log("GraphQL: http://localhost:4000/graphql"));
