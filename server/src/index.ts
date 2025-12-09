import "dotenv/config";
import { ApolloServer } from "apollo-server";
import { connectDB } from "./db";
import { typeDefs } from "./graphql/typeDefs";
import { resolvers } from "./graphql/resolvers";
import { createCategoryLoader } from "./loaders/categoryLoader";

async function start() {

  const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/risk-manager";
  await connectDB(MONGO_URI);

  const server = new ApolloServer({
    typeDefs,
    resolvers,

    context: ({ req }) => {
      return {
        user: req?.headers["x-user"] || null, // later used for createdBy
        loaders: {
          category: createCategoryLoader(),
        },
      };
    },
  });


  const PORT = process.env.PORT || 4000;
  const { url } = await server.listen({ port: +PORT });

  console.log(`🚀  GraphQL server running at: ${url}`);
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});
