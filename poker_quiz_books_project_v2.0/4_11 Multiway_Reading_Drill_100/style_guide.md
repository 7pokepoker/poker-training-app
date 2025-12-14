# Style Guide for 4.11 Multiway Reading Drill 100

This document outlines the style guidelines for creating content for the "4.11 Multiway Reading Drill 100" book.

## General Principles

*   **Clarity and Conciseness**: Explanations should be clear, direct, and to the point. Avoid jargon where simpler terms suffice, or explain jargon clearly.
*   **Educational Focus**: The primary goal is to educate and improve the reader's multiway reading skills. Every question and explanation should contribute to this goal.
*   **Consistency**: Maintain consistent terminology, formatting, and tone throughout the book.

## Markdown Formatting

*   **Headings**: Use ATX style headings (e.g., `# Chapter Title`, `## Section Title`, `### Subsection Title`).
*   **Bold Text**: Use `**bold**` for emphasis on key terms or concepts.
*   **Italic Text**: Use `*italic*` for less strong emphasis or for specific terms being introduced.
*   **Code/Hand Examples**: Use backticks (`` ` ``) for inline code or specific hand examples (e.g., `A♠ K♦`). For longer code blocks or detailed hand histories, use fenced code blocks (```python ... ``` or ```text ... ```).
*   **Lists**: Use ordered lists for steps or numbered points, and unordered lists for general points.

## Content Guidelines

### Drills (Questions)

*   **Structure**: Each drill should follow a consistent structure:
    *   `### ドリルX-Y-Z` (e.g., `### ドリル1-1-1`)
    *   `**状況:**` (Scenario description)
    *   `**選択肢:**` (Multiple-choice options, typically 3-4)
    *   `**解答と解説:**` (Detailed answer and explanation)
*   **Scenario Description**: Provide enough detail for the reader to understand the situation, including:
    *   Your position
    *   Opponent positions and actions (preflop, flop, turn, river)
    *   Board texture
    *   Relevant player types or stack sizes (if applicable to the drill's focus)
*   **Options**: Options should be plausible and represent common lines of play or common misconceptions.
*   **Answer and Explanation**: This is the most crucial part. It should:
    *   Clearly state the correct answer.
    *   Explain *why* it's the correct answer, referencing poker theory, opponent tendencies, and the specific situation.
    *   Explain *why* other options are incorrect or suboptimal.
    *   Reinforce the learning objective of the drill.
    *   Focus on the multiway reading aspect: how to narrow ranges, interpret actions, and understand player interactions.

### Terminology

*   Use standard poker terminology (e.g., UTG, MP, CO, BTN, SB, BB, Open Raise, 3-bet, Call, Fold, Check, Bet, Raise, Flop, Turn, River, Range, Equity, Pot Odds, Implied Odds, etc.).
*   Translate English poker terms into Japanese consistently if a standard translation exists, or use the English term if it's commonly understood.

### Tone

*   **Authoritative yet approachable**: Present information confidently but in a way that encourages learning.
*   **Encouraging**: Motivate the reader to improve their skills.

## Example Drill Structure

```markdown
### ドリル1-1-1

**状況:**

*   あなたはBTN。
*   UTGがオープンレイズ。
*   MPがコール。
*   あなたはどのようなレンジでプレイすべきか？

**選択肢:**

1.  タイトなレンジで3ベットする
2.  広めのレンジでコールする
3.  フォールドする

**解答と解説:**

（ここに解答と詳細な解説を記述します。UTGとMPのレンジを考慮した上でのBTNの最適なアクションについて説明します。）
```
