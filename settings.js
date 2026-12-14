module.exports = {
    uiPort: process.env.PORT || 1880,
    flowFile: "flows.json",
    credentialSecret: false,
    httpAdminRoot: false,
    functionGlobalContext: {},
    logging: { console: { level: "info" } }
};
