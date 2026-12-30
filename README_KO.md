# SystemSketch

**에이전트용 시스템·아키텍처 다이어그램과 설명 페이지. 소스 근거를 바탕으로 검증합니다.** SystemSketch는 요청, Mermaid 초안 또는 코드베이스를 대화형 HTML 다이어그램과 한 페이지 설명으로 바꾸는 독립형 Agent Skill 패키지입니다.

[![Version](https://img.shields.io/badge/version-0.1.0--dev.0-orange)](CHANGELOG.md) · [Apache-2.0](LICENSE) · [업스트림 저작자 표시](NOTICE)

현재 개발 버전: `v0.1.0-dev.0`

> SystemSketch는 [Archify](https://github.com/tt-a1i/archify)를 기반으로 한 독립 파생 프로젝트입니다. [NOTICE](NOTICE)와 [보존된 업스트림 기록](docs/upstream/ARCHIFY-CHANGELOG.md)을 확인하세요. 업스트림 프로젝트와 제휴하거나 승인을 받은 것은 아닙니다.

## 기능

- 아키텍처, 워크플로, 시퀀스, 데이터 흐름, 라이프사이클, ERD, 클래스, 트리, 타임라인, 워터폴 등 10가지 다이어그램.
- 오프라인 보기·편집이 가능한 단일 HTML과 SVG, Excalidraw, Story, 동영상 내보내기.
- 소스 근거가 포함된 저장소 다이어그램과 선택형 Code Analysis 보고서.
- Explainer 페이지와 로컬 PR/MR 변경 워크스루.
- `systemsketch` CLI를 통한 다이어그램 및 산출물 검증.

## Explainer 페이지

기본 `offer` 모드는 먼저 텍스트로 답하고 복잡한 주제에 대해 대화당 한 번만 Explainer 페이지를 제안합니다. 요청하지 않은 페이지를 자동으로 만들지 않습니다. `[systemsketch explainer: on-demand]`로 제안을 끌 수 있으며, 자동 생성은 `[systemsketch explainer: proactive]` 또는 `[systemsketch explainer: always-on]`을 명시적으로 설정한 경우에만 활성화됩니다. 전역 규칙 파일 예: `~/.codex/AGENTS.md`.

## 에이전트에 설치

확인된 Skills CLI 대상은 Claude Code, Codex CLI, Cursor, OpenCode, GitHub Copilot, Devin입니다. 다음 예시는 현재 프로젝트 범위로 설치합니다.

```sh
npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch \
  --skill systemsketch --skill systemsketch-pr --agent codex --copy --yes
```

`codex`를 `claude-code`, `cursor`, `opencode`, `github-copilot` 또는 `devin`으로 바꾸세요. 사용자 전체 설치가 필요할 때만 `--global`을 추가합니다.

목록에 없는 에이전트는 [호환성 및 수동 설치 안내](systemsketch/references/agent-compatibility.md)를 참고하세요. 자세한 내용은 [README](README.md)와 [기본 Skill](systemsketch/SKILL.md)을 확인하세요.
