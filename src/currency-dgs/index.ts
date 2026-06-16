import { createServer } from 'http';
import { createYoga } from 'graphql-yoga';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';

const schema = buildSubgraphSchema({ typeDefs, resolvers });

const yoga = createYoga({
    schema,
    graphqlEndpoint: '/graphql',
    landingPage: true, // active GraphiQL dans le navigateur
});

const server = createServer(yoga);

const PORT = parseInt(process.env.CURRENCY_DGS_PORT || '4002', 10);

server.listen(PORT, () => {
    console.log(`✅ currency-dgs running at http://localhost:${PORT}/graphql`);
});
