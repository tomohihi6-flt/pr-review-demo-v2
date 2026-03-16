---
name: PR Reviewer
description: プロジェクト固有の規約に基づいてプルリクエストのdiffをレビューするスキル。
---

# PR Reviewer Skill

このスキルは、プロジェクトの `rules.md` に定義された規約に基づいて、コード変更（diff）を自動レビューするために使用されます。

## 使用方法

1.  **静的解析の実行**: まず、`npm run lint` を実行して、機械的に検出可能なエラーを確認します。
2.  **diffの確認**: プルリクエストのdiffを確認し、静的解析では見つけられない論理的な規約違反（マジックナンバー、ハードコードされたシークレットなど）をチェックします。
3.  **総合評価**: ツール結果と目視レビューを組み合わせて、以下の形式でフィードバックを行います。

## フィードバック形式

> [!WARNING]
> **規約違反の指摘**
> - **対象**: [ファイル名/行数]
> - **タイプ**: [静的解析結果 / 目視レビュー]
> - **内容**: [規約の何条に違反しているか、具体的な理由]
> - **修正案**: [どのように修正すべきか]

## 参照ファイル
- [.agent/skills/pr-reviewer/rules.md](file:///c:/Users/tomohirokawatani/Documents/dev/antigravity-tutorial/.agent/skills/pr-reviewer/rules.md)
