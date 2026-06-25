import { createServer } from 'http';
import { createYoga } from 'graphql-yoga';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';

const schema = buildSubgraphSchema({ typeDefs, resolvers });
const yoga = createYoga({ schema, graphqlEndpoint: '/graphql', landingPage: true });
const server = createServer(yoga);

const PORT = parseInt(process.env.RECOMMENDATION_DGS_PORT || '4004', 10);

server.listen(PORT, () => {
    console.log(`✅ recommendation-dgs running at http://localhost:${PORT}/graphql`);
});
