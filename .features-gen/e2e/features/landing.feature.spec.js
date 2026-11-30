// Generated from: e2e/features/landing.feature
import { test } from "../../../e2e/steps/fixtures.ts";

test.describe('Landing page and navigation', () => {

  test('The landing page shows the welcome heading and a card for each section', { tag: ['@ui', '@REQ-1'] }, async ({ When, Then, And, page }) => { 
    await When('the visitor opens the "Home" page', null, { page }); 
    await Then('the page heading is "TSQR Support Portal"', null, { page }); 
    await And('the page shows the card "Apps"', null, { page }); 
    await And('the page shows the card "Uptime"', null, { page }); 
    await And('the page shows the card "Tickets"', null, { page }); 
    await And('the page shows the card "About Us"', null, { page }); 
    await And('the page shows the card "Contact"', null, { page }); 
  });

  test.describe('The navigation bar opens the page of the link <link>', () => {

    test('The navigation bar opens the page of the link Apps', { tag: ['@ui', '@REQ-2'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('the visitor is on the "Home" page', null, { page }); 
      await When('the visitor selects "Apps" in the navigation bar', null, { page }); 
      await Then('the page heading is "Applications"', null, { page }); 
      await And('the address ends with "/apps"', null, { page }); 
    });

    test('The navigation bar opens the page of the link Uptime', { tag: ['@ui', '@REQ-2'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('the visitor is on the "Home" page', null, { page }); 
      await When('the visitor selects "Uptime" in the navigation bar', null, { page }); 
      await Then('the page heading is "Service Uptime"', null, { page }); 
      await And('the address ends with "/uptime"', null, { page }); 
    });

    test('The navigation bar opens the page of the link Tickets', { tag: ['@ui', '@REQ-2'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('the visitor is on the "Home" page', null, { page }); 
      await When('the visitor selects "Tickets" in the navigation bar', null, { page }); 
      await Then('the page heading is "Support Tickets"', null, { page }); 
      await And('the address ends with "/tickets"', null, { page }); 
    });

    test('The navigation bar opens the page of the link About Us', { tag: ['@ui', '@REQ-2'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('the visitor is on the "Home" page', null, { page }); 
      await When('the visitor selects "About Us" in the navigation bar', null, { page }); 
      await Then('the page heading is "About Us"', null, { page }); 
      await And('the address ends with "/about-us"', null, { page }); 
    });

    test('The navigation bar opens the page of the link Contact', { tag: ['@ui', '@REQ-2'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('the visitor is on the "Home" page', null, { page }); 
      await When('the visitor selects "Contact" in the navigation bar', null, { page }); 
      await Then('the page heading is "Contact Us"', null, { page }); 
      await And('the address ends with "/contact"', null, { page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('e2e/features/landing.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":["@ui","@REQ-1"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When the visitor opens the \"Home\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Home\"","children":[{"start":23,"value":"Home","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the page heading is \"TSQR Support Portal\"","stepMatchArguments":[{"group":{"start":20,"value":"\"TSQR Support Portal\"","children":[{"start":21,"value":"TSQR Support Portal","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And the page shows the card \"Apps\"","stepMatchArguments":[{"group":{"start":24,"value":"\"Apps\"","children":[{"start":25,"value":"Apps","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the page shows the card \"Uptime\"","stepMatchArguments":[{"group":{"start":24,"value":"\"Uptime\"","children":[{"start":25,"value":"Uptime","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"And the page shows the card \"Tickets\"","stepMatchArguments":[{"group":{"start":24,"value":"\"Tickets\"","children":[{"start":25,"value":"Tickets","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"And the page shows the card \"About Us\"","stepMatchArguments":[{"group":{"start":24,"value":"\"About Us\"","children":[{"start":25,"value":"About Us","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"And the page shows the card \"Contact\"","stepMatchArguments":[{"group":{"start":24,"value":"\"Contact\"","children":[{"start":25,"value":"Contact","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":18,"pickleLine":23,"tags":["@ui","@REQ-2"],"steps":[{"pwStepLine":19,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given the visitor is on the \"Home\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Home\"","children":[{"start":23,"value":"Home","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When the visitor selects \"Apps\" in the navigation bar","stepMatchArguments":[{"group":{"start":20,"value":"\"Apps\"","children":[{"start":21,"value":"Apps","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then the page heading is \"Applications\"","stepMatchArguments":[{"group":{"start":20,"value":"\"Applications\"","children":[{"start":21,"value":"Applications","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"And the address ends with \"/apps\"","stepMatchArguments":[{"group":{"start":22,"value":"\"/apps\"","children":[{"start":23,"value":"/apps","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":25,"pickleLine":24,"tags":["@ui","@REQ-2"],"steps":[{"pwStepLine":26,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given the visitor is on the \"Home\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Home\"","children":[{"start":23,"value":"Home","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When the visitor selects \"Uptime\" in the navigation bar","stepMatchArguments":[{"group":{"start":20,"value":"\"Uptime\"","children":[{"start":21,"value":"Uptime","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then the page heading is \"Service Uptime\"","stepMatchArguments":[{"group":{"start":20,"value":"\"Service Uptime\"","children":[{"start":21,"value":"Service Uptime","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"And the address ends with \"/uptime\"","stepMatchArguments":[{"group":{"start":22,"value":"\"/uptime\"","children":[{"start":23,"value":"/uptime","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":32,"pickleLine":25,"tags":["@ui","@REQ-2"],"steps":[{"pwStepLine":33,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given the visitor is on the \"Home\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Home\"","children":[{"start":23,"value":"Home","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When the visitor selects \"Tickets\" in the navigation bar","stepMatchArguments":[{"group":{"start":20,"value":"\"Tickets\"","children":[{"start":21,"value":"Tickets","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then the page heading is \"Support Tickets\"","stepMatchArguments":[{"group":{"start":20,"value":"\"Support Tickets\"","children":[{"start":21,"value":"Support Tickets","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"And the address ends with \"/tickets\"","stepMatchArguments":[{"group":{"start":22,"value":"\"/tickets\"","children":[{"start":23,"value":"/tickets","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":39,"pickleLine":26,"tags":["@ui","@REQ-2"],"steps":[{"pwStepLine":40,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given the visitor is on the \"Home\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Home\"","children":[{"start":23,"value":"Home","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":41,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When the visitor selects \"About Us\" in the navigation bar","stepMatchArguments":[{"group":{"start":20,"value":"\"About Us\"","children":[{"start":21,"value":"About Us","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":42,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then the page heading is \"About Us\"","stepMatchArguments":[{"group":{"start":20,"value":"\"About Us\"","children":[{"start":21,"value":"About Us","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":43,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"And the address ends with \"/about-us\"","stepMatchArguments":[{"group":{"start":22,"value":"\"/about-us\"","children":[{"start":23,"value":"/about-us","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":46,"pickleLine":27,"tags":["@ui","@REQ-2"],"steps":[{"pwStepLine":47,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given the visitor is on the \"Home\" page","stepMatchArguments":[{"group":{"start":22,"value":"\"Home\"","children":[{"start":23,"value":"Home","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":48,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When the visitor selects \"Contact\" in the navigation bar","stepMatchArguments":[{"group":{"start":20,"value":"\"Contact\"","children":[{"start":21,"value":"Contact","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":49,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then the page heading is \"Contact Us\"","stepMatchArguments":[{"group":{"start":20,"value":"\"Contact Us\"","children":[{"start":21,"value":"Contact Us","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":50,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"And the address ends with \"/contact\"","stepMatchArguments":[{"group":{"start":22,"value":"\"/contact\"","children":[{"start":23,"value":"/contact","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end