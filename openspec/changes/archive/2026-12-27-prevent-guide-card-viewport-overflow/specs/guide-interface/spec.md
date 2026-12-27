# Spec Delta

## ADDED Requirements

### Requirement: Responsive phase and file-tree containment
The phase detail and file tree cards SHALL remain within the viewport at mobile, tablet, and desktop widths without causing horizontal overflow in the guide document.

#### Scenario: Viewing the cards at any viewport width
- **WHEN** a visitor views the guide at mobile, tablet, or desktop viewport widths
- **THEN** the phase detail card and file tree card remain within the viewport and the guide document does not scroll horizontally

#### Scenario: Viewing long phase-detail content
- **WHEN** phase details contain long text or inline code at any viewport width
- **THEN** the content wraps or reflows within the phase detail card

#### Scenario: Viewing long file-tree entries
- **WHEN** file-tree paths or annotations exceed the available card width
- **THEN** horizontal scrolling is confined to the tree content region while the card and guide document remain within the viewport
