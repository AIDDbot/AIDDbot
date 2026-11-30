@s0013-US3
Feature: Navigate the project brain through one index

  @s0013-US3R1 @s0013-US3R2
  Scenario: Navigate a newly indexed source
    Given an ordinary Markdown source in the technology folder with an ID and no type
    And the brain index links to it with a short description
    When I read the index in the repository
    Then I can identify and follow the source
    When I build the explorer and open the index from the overview
    Then the same entry opens the corresponding full document

  @s0013-US3R3
  Scenario: Keep existing documents accessible after migration
    Given the catalog has no "topic" or "wiki-page" entry
    When I follow the index link to the project intent
    Then I can read the original document in Markdown and in the explorer
    And its existing ID and path are preserved

  @s0013-US3R3
  Scenario: Detect a mistyped catalog ID
    Given a source explicitly declares the unknown type "adrr"
    When the explorer validates its metadata
    Then the diagnostic identifies the source and "adrr"
