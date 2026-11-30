// Generated from: e2e/features/apps.feature
import { test } from "../../../e2e/steps/fixtures.ts";

test.describe('Apps page', () => {

  test('The apps page lists the catalogue with name and description', { tag: ['@ui', '@REQ-3'] }, async ({ When, Then, And, page }) => { 
    await When('the visitor opens the "Apps" page', null, { page }); 
    await Then('the page heading is "Applications"', null, { page }); 
    await And('the page lists the app "Tool Library" with the description "Browse, search, and manage the tool catalog across all locations."', null, { page }); 
    await And('the page lists the app "Reservations" with the description "Manage tool reservations, waitlists, and pickup confirmations."', null, { page }); 
    await And('the page lists the app "Support Portal" with the description "This support portal — submit tickets and monitor platform health."', null, { page }); 
  });

  test('An app with the status Coming Soon shows the badge', { tag: ['@ui', '@REQ-4'] }, async ({ When, Then, page }) => { 
    await When('the visitor opens the "Apps" page', null, { page }); 
    await Then('the app "Admin Dashboard" shows the badge "Coming Soon"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('e2e/features/apps.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":["@ui","@REQ-3"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When the visitor opens the \"Apps\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Apps\"","children":[{"start":23,"value":"Apps","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the page heading is \"Applications\"","stepMatchArguments":[{"group":{"start":20,"value":"\"Applications\"","children":[{"start":21,"value":"Applications","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And the page lists the app \"Tool Library\" with the description \"Browse, search, and manage the tool catalog across all locations.\"","stepMatchArguments":[{"group":{"start":23,"value":"\"Tool Library\"","children":[{"start":24,"value":"Tool Library","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":59,"value":"\"Browse, search, and manage the tool catalog across all locations.\"","children":[{"start":60,"value":"Browse, search, and manage the tool catalog across all locations.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the page lists the app \"Reservations\" with the description \"Manage tool reservations, waitlists, and pickup confirmations.\"","stepMatchArguments":[{"group":{"start":23,"value":"\"Reservations\"","children":[{"start":24,"value":"Reservations","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":59,"value":"\"Manage tool reservations, waitlists, and pickup confirmations.\"","children":[{"start":60,"value":"Manage tool reservations, waitlists, and pickup confirmations.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"And the page lists the app \"Support Portal\" with the description \"This support portal — submit tickets and monitor platform health.\"","stepMatchArguments":[{"group":{"start":23,"value":"\"Support Portal\"","children":[{"start":24,"value":"Support Portal","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":61,"value":"\"This support portal — submit tickets and monitor platform health.\"","children":[{"start":62,"value":"This support portal — submit tickets and monitor platform health.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":14,"pickleLine":13,"tags":["@ui","@REQ-4"],"steps":[{"pwStepLine":15,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When the visitor opens the \"Apps\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Apps\"","children":[{"start":23,"value":"Apps","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then the app \"Admin Dashboard\" shows the badge \"Coming Soon\"","stepMatchArguments":[{"group":{"start":8,"value":"\"Admin Dashboard\"","children":[{"start":9,"value":"Admin Dashboard","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":42,"value":"\"Coming Soon\"","children":[{"start":43,"value":"Coming Soon","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end