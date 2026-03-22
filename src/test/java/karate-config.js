function fn() {
  // 1. Determine environment (default to 'staging')
  var env = karate.env || 'staging';
  karate.log('Karate environment is:', env);

  // 2. Load the static TMF endpoints
  var endpoints = karate.read('classpath:envconfig/endpoints.json');

  // 3. Load the environment-specific data
  var envData = karate.read('classpath:envconfig/' + env + '.json');

  // 4. Build the final configuration object
  var config = {
    env: env,
    apis: envData.apis,      // e.g., apis.SOM
    endpoints: endpoints,     // e.g., endpoints.serviceOrder
    authUrl: envData.authUrl
  };

  // 5. Global Karate configurations
  karate.configure('connectTimeout', 5000);
  karate.configure('readTimeout', 5000);

  return config;
}