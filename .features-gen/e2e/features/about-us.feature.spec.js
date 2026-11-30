// Generated from: e2e/features/about-us.feature
import { test } from "../../../e2e/steps/fixtures.ts";

test.describe('About us page', () => {

  test('The about us page shows the mission, platform and team sections', { tag: ['@ui', '@REQ-18'] }, async ({ When, Then, And, page }) => { 
    await When('the visitor opens the "About Us" page', null, { page }); 
    await Then('the page heading is "About Us"', null, { page }); 
    await And('the page shows the section "Our Mission"', null, { page }); 
    await And('the page shows the section "Platform"', null, { page }); 
    await And('the page shows the section "The Team"', null, { page }); 
    await And('the page shows the text "TSQR (Tool Sharing & Quick Reservation)"', null, { page }); 
  });

  test('The about us page lists the team members with their roles', { tag: ['@ui', '@REQ-19'] }, async ({ When, Then, And, page }) => { 
    await When('the visitor opens the "About Us" page', null, { page }); 
    await Then('the page lists the team member "Lyuben Bobchev" with the role "Lead Developer"', null, { page }); 
    await And('the page lists the team member "Support Team" with the role "Customer Success"', null, { page }); 
    await And('the page lists the team member "Operations" with the role "Infrastructure & DevOps"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('e2e/features/about-us.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":["@ui","@REQ-18"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When the visitor opens the \"About Us\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"About Us\"","children":[{"start":23,"value":"About Us","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the page heading is \"About Us\"","stepMatchArguments":[{"group":{"start":20,"value":"\"About Us\"","children":[{"start":21,"value":"About Us","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And the page shows the section \"Our Mission\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Our Mission\"","children":[{"start":28,"value":"Our Mission","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the page shows the section \"Platform\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Platform\"","children":[{"start":28,"value":"Platform","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"And the page shows the section \"The Team\"","stepMatchArguments":[{"group":{"start":27,"value":"\"The Team\"","children":[{"start":28,"value":"The Team","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"And the page shows the text \"TSQR (Tool Sharing & Quick Reservation)\"","stepMatchArguments":[{"group":{"start":24,"value":"\"TSQR (Tool Sharing & Quick Reservation)\"","children":[{"start":25,"value":"TSQR (Tool Sharing & Quick Reservation)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":15,"pickleLine":14,"tags":["@ui","@REQ-19"],"steps":[{"pwStepLine":16,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When the visitor opens the \"About Us\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"About Us\"","children":[{"start":23,"value":"About Us","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then the page lists the team member \"Lyuben Bobchev\" with the role \"Lead Developer\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Lyuben Bobchev\"","children":[{"start":32,"value":"Lyuben Bobchev","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":62,"value":"\"Lead Developer\"","children":[{"start":63,"value":"Lead Developer","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"And the page lists the team member \"Support Team\" with the role \"Customer Success\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Support Team\"","children":[{"start":32,"value":"Support Team","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":60,"value":"\"Customer Success\"","children":[{"start":61,"value":"Customer Success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"And the page lists the team member \"Operations\" with the role \"Infrastructure & DevOps\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Operations\"","children":[{"start":32,"value":"Operations","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":58,"value":"\"Infrastructure & DevOps\"","children":[{"start":59,"value":"Infrastructure & DevOps","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end