# Task Manager Frontend

React + TypeScript を用いて作成したタスク管理アプリのフロントエンドです。

## 概要

このアプリは、タスクの登録・編集・削除・分析を行える
Webアプリケーションです。

バックエンド(API)と通信し、
PostgreSQLに保存されたタスクを管理できます。

Renderにデプロイ済みです。以下のページで、Webアプリケーションとして実際に利用できます。立ち上げに数秒ほど時間を要します。
https://webpro2026-frontend.onrender.com/

## 主な機能

- タスクの追加
- タスクの編集
- タスクの削除
- タスク検索
- 完了済みタスク表示
- 優先度表示
- 期限間近の表示
- タスク詳細ポップアップ
- 分析画面（円グラフ）
- カレンダー表示

## 使用技術

- React
- TypeScript
- Vite
- React Calendar
- Recharts
- Fetch API
- Render

## 画面イメージ

### ホーム画面

<img width="419" height="524" alt="image" src="https://github.com/user-attachments/assets/5213e639-df34-4c38-9a22-5a2a1fa40241" />

### 分析画面

<img width="404" height="539" alt="image" src="https://github.com/user-attachments/assets/1fa52053-cb00-4c7b-aa32-ccc78f49b515" />

### カレンダー画面

<img width="959" height="497" alt="スクリーンショット 2026-07-14 111007" src="https://github.com/user-attachments/assets/1c650836-ff5a-415e-b8c0-e1867e336b4c" />

各タスクボタンを押すと、ポップアップで詳細が確認できます。

<img width="959" height="495" alt="スクリーンショット 2026-07-14 111020" src="https://github.com/user-attachments/assets/ffbcc90c-e035-4f1e-a9d6-8d38239e9a55" />

## 起動方法

```bash
npm install
npm run dev
```

## バックエンド

バックエンドはExpress + TypeScriptで実装しています。詳細は以下のgithubに公開しています。

https://github.com/kt-blip-jp/webpro2026

## システム構成

```mermaid
flowchart LR
A[React] --> B[Express API]
B --> C[(PostgreSQL)]
```
