@s0013-US1
Feature: Choose document types for a project

  @s0013-US1R1
  Scenario: Consult the catalog and its explorer views
    Given the Markdown catalog describes the ADR type and when to use it
    When I open the catalog table in the explorer
    Then I see its category and description
    And the table omits the "When to use" header and its cells
    When I open "#/type/adr"
    Then I see the usage guidance from the Markdown entry

  @s0013-US1R2
  Scenario: Understand a core dependency
    When I read any core entry
    Then its description identifies the AIDDbot operation that needs it

  @s0013-US1R3
  Scenario: Adopt one optional type
    Given two optional types apply to different project needs
    When my team requires one of them
    Then the other remains optional
