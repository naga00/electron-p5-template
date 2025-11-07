# electron-p5-template

Electronとp5.jsを使ったデスクトップアプリケーションのテンプレートです。

## 必要な環境

- Node.js (v14以上推奨)
- npm または yarn

## セットアップ

1. リポジトリをクローンまたはダウンロードします

```bash
git clone <repository-url>
cd electron-p5-template
```

2. 依存関係をインストールします

```bash
npm install
```

## 使い方

### 開発モードで起動

アプリケーションを開発モードで起動するには、以下のコマンドを実行します：

```bash
npm start
```

または

```bash
npm run dev
```

### p5.jsスケッチの編集

`sketch.js` ファイルを編集して、p5.jsのスケッチを作成・編集できます。

```javascript
function setup() {
  // フルスクリーン用に画面サイズいっぱいのcanvasを作成
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  // ここに描画コードを書きます
}
```

### 設定

`main.js` ファイルの上部で、アプリケーションの動作を設定できます：

```javascript
const HIDE_CURSOR = true; // falseにするとカーソルが表示されます
const START_FULLSCREEN = true; // falseにすると通常ウィンドウで起動します
```

### キーボードショートカット

- **F11**: フルスクリーンとウィンドウモードを切り替え
- **ESC**: フルスクリーンモードを解除（フルスクリーン時のみ）

### アプリケーションのビルド

#### macOS用にビルド

```bash
npm run build:mac
```

#### Windows用にビルド

```bash
npm run build:win
```

#### すべてのプラットフォーム用にビルド

```bash
npm run build:all
```

ビルドされたファイルは `dist` ディレクトリに出力されます。

## 機能

- **フルスクリーン表示**: デフォルトでフルスクリーンモードで起動
- **カーソル非表示**: フルスクリーン表示時にカーソルを自動的に非表示（設定可能）
- **キーボードショートカット**: F11とESCキーでフルスクリーンを制御
- **自動リサイズ**: ウィンドウサイズ変更時にcanvasが自動的にリサイズ

## プロジェクト構造

```
electron-p5-template/
├── main.js          # Electronのメインプロセス（設定変数を含む）
├── index.html       # アプリケーションのHTML
├── sketch.js        # p5.jsのスケッチファイル
├── libraries/       # p5.jsライブラリ
│   └── p5.min.js
├── build/           # ビルド用リソース（アイコンなど）
└── dist/            # ビルド出力先
```

## ライセンス

MIT