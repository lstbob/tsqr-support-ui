// Generated from: e2e/features/uptime.feature
import { test } from "../../../e2e/steps/fixtures.ts";

test.describe('Service uptime', () => {

  test('The uptime page lists the monitored services', { tag: ['@ui', '@REQ-12'] }, async ({ When, Then, And, page }) => { 
    await When('the visitor opens the "Uptime" page', null, { page }); 
    await Then('the page heading is "Service Uptime"', null, { page }); 
    await And('the page shows the service "Tool Library API"', null, { page }); 
    await And('the page shows the service "Notification Service"', null, { page }); 
    await And('the page shows the service "Postgres Database"', null, { page }); 
  });

  test('The uptime page shows the incident history table', { tag: ['@ui', '@REQ-13'] }, async ({ When, Then, And, page }) => { 
    await When('the visitor opens the "Uptime" page', null, { page }); 
    await Then('the page shows the section "Incident History"', null, { page }); 
    await And('the incident table has the column "Date"', null, { page }); 
    await And('the incident table has the column "Service"', null, { page }); 
    await And('the incident table has the column "Duration"', null, { page }); 
    await And('the incident table has the column "Status"', null, { page }); 
    await And('the incident table has a row for "Notification Service" that lasted "134m"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('e2e/features/uptime.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":["@ui","@REQ-12"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When the visitor opens the \"Uptime\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Uptime\"","children":[{"start":23,"value":"Uptime","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the page heading is \"Service Uptime\"","stepMatchArguments":[{"group":{"start":20,"value":"\"Service Uptime\"","children":[{"start":21,"value":"Service Uptime","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And the page shows the service \"Tool Library API\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Tool Library API\"","children":[{"start":28,"value":"Tool Library API","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the page shows the service \"Notification Service\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Notification Service\"","children":[{"start":28,"value":"Notification Service","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"And the page shows the service \"Postgres Database\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Postgres Database\"","children":[{"start":28,"value":"Postgres Database","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":14,"pickleLine":13,"tags":["@ui","@REQ-13"],"steps":[{"pwStepLine":15,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When the visitor opens the \"Uptime\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Uptime\"","children":[{"start":23,"value":"Uptime","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then the page shows the section \"Incident History\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Incident History\"","children":[{"start":28,"value":"Incident History","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And the incident table has the column \"Date\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Date\"","children":[{"start":35,"value":"Date","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"And the incident table has the column \"Service\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Service\"","children":[{"start":35,"value":"Service","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"And the incident table has the column \"Duration\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Duration\"","children":[{"start":35,"value":"Duration","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"And the incident table has the column \"Status\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Status\"","children":[{"start":35,"value":"Status","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"And the incident table has a row for \"Notification Service\" that lasted \"134m\"","stepMatchArguments":[{"group":{"start":33,"value":"\"Notification Service\"","children":[{"start":34,"value":"Notification Service","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":68,"value":"\"134m\"","children":[{"start":69,"value":"134m","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end