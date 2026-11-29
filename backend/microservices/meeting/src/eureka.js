const { Eureka } = require('eureka-js-client');

function registerWithEureka(port) {
    const host = 'localhost';

    const client = new Eureka({
        instance: {
            app: 'MEETING',
            instanceId: `meeting:${port}`,
            hostName: host,
            ipAddr: '127.0.0.1',
            port: { '$': port, '@enabled': true },
            vipAddress: 'meeting',
            statusPageUrl: `http://${host}:${port}/health`,
            healthCheckUrl: `http://${host}:${port}/health`,
            dataCenterInfo: {
                '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
                name: 'MyOwn',
            },
        },
        eureka: {
            host: 'localhost',
            port: 8761,
            servicePath: '/eureka/apps/',
        },
    });

    client.start((error) => {
        console.log(error || 'Registered with Eureka');
    });

    process.on('SIGINT', () => {
        client.stop(() => process.exit());
    });

    return client;
}

module.exports = { registerWithEureka };