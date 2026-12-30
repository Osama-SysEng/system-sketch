# SystemSketch

**エージェント向けのシステム図・アーキテクチャ図・解説ページ。ソースに基づく検証にも対応します。** SystemSketch は、依頼文、Mermaid の下書き、コードベースから、対話型 HTML 図表や 1 ページ解説を作る独立した Agent Skill パッケージです。

[![Version](https://img.shields.io/badge/version-0.1.0--dev.0-orange)](CHANGELOG.md) · [Apache-2.0](LICENSE) · [上流の帰属表示](NOTICE)

現在の開発版: `v0.1.0-dev.0`

> SystemSketch は [Archify](https://github.com/tt-a1i/archify) を基にした独立した派生プロジェクトです。[NOTICE](NOTICE) と[保持された上流の履歴](docs/upstream/ARCHIFY-CHANGELOG.md)を参照してください。上流プロジェクトとの提携・承認を示すものではありません。

## 機能

- アーキテクチャ、ワークフロー、シーケンス、データフロー、ライフサイクル、ERD、クラス、ツリー、タイムライン、ウォーターフォールの 10 種類。
- オフラインで閲覧・編集できる単体 HTML と、SVG、Excalidraw、Story、動画のエクスポート。
- ソース根拠付きのリポジトリ図と、任意の Code Analysis レポート。
- Explainer ページおよびローカル PR/MR 変更ウォークスルー。
- `systemsketch` CLI による図表と成果物の検証。

## Explainer ページ

既定の `offer` モードは最初にテキストで回答し、複雑な話題について会話につき一度だけ Explainer を提案します。依頼なしにページは作りません。`[systemsketch explainer: on-demand]` で提案を停止できます。自動生成は `[systemsketch explainer: proactive]` または `[systemsketch explainer: always-on]` を明示的に設定した場合のみです。グローバルルールファイルの例: `~/.codex/AGENTS.md`。

## エージェントへのインストール

確認済みの Skills CLI 対象は Claude Code、Codex CLI、Cursor、OpenCode、GitHub Copilot、Devin です。次の例は現在のプロジェクトにインストールします。

```sh
npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch \
  --skill systemsketch --skill systemsketch-pr --agent codex --copy --yes
```

`codex` は `claude-code`、`cursor`、`opencode`、`github-copilot` または `devin` に置き換えます。ユーザー全体にインストールする場合だけ `--global` を追加してください。

その他のエージェントは[互換性と手動インストールの説明](systemsketch/references/agent-compatibility.md)を参照してください。詳しい使い方は[README](README.md)と[メイン Skill](systemsketch/SKILL.md)をご覧ください。
