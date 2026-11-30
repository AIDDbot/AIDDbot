@s0013-US2
Feature: Find the rule for updating a document

  @s0013-US2R1
  Scenario: Update an architecture decision
    When I read the catalog entry for an ADR
    Then its scope tells me it belongs to the project
    And its description links to the ADR writing rule
    And the scope definition imposes no update policy
