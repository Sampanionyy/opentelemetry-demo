import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { ApolloGateway, IntrospectAndCompose } from '@apollo/gateway';

const gateway = new ApolloGateway({
    supergraphSdl: new IntrospectAndCompose({
        subgraphs: [
            { name: 'currency', url: 'http://currency-dgs:4002/graphql' },
            { name: 'ad', url: 'http://ad-dgs:4003/graphql' },
        ],
    }),
});

const server = new ApolloServer({ gateway });

const { url } = await startStandaloneServer(server, { listen: { port: 4000 } });
console.log(`Gateway running at ${url}`);
