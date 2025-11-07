const { app, BrowserWindow, screen } = require('electron');

let mainWindow;

const HIDE_CURSOR = true; // falseにするとカーソルが表示されます
const START_FULLSCREEN = true; // falseにすると通常ウィンドウで起動します

function createWindow() {
  try {
    // プライマリディスプレイのサイズを取得
    const primaryDisplay = screen.getPrimaryDisplay();
    const { width, height } = primaryDisplay.workAreaSize;

    // メインウィンドウを作成
    mainWindow = new BrowserWindow({
      width: width,
      height: height,
      fullscreen: START_FULLSCREEN, // フルスクリーンモードで起動
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        enableRemoteModule: false
      },
      backgroundColor: '#000000', // フルスクリーン用に黒背景
      show: false // 準備ができてから表示
    });

    // index.htmlを読み込む
    mainWindow.loadFile('index.html');

    // ページ読み込み後にスクロールバーとカーソルを非表示にするCSSを挿入
    mainWindow.webContents.on('did-finish-load', () => {
      const cursorStyle = HIDE_CURSOR ? 'cursor: none !important;' : '';
      mainWindow.webContents.insertCSS(`
        ::-webkit-scrollbar {
          display: none;
        }
        body {
          -ms-overflow-style: none;
          scrollbar-width: none;
          ${cursorStyle}
        }
        ${HIDE_CURSOR ? '* { cursor: none !important; }' : ''}
      `);
    });

    // ウィンドウが準備できたら表示
    mainWindow.once('ready-to-show', () => {
      mainWindow.show();
    });

    // キーボードショートカット
    mainWindow.webContents.on('before-input-event', (event, input) => {
      // F11キーでフルスクリーン切り替え
      if (input.key === 'F11') {
        mainWindow.setFullScreen(!mainWindow.isFullScreen());
      }
      // ESCキーでフルスクリーンをオフ
      if (input.key === 'Escape' && mainWindow.isFullScreen()) {
        mainWindow.setFullScreen(false);
      }
    });

    // 開発者ツールを開く（本番環境では削除してください）
    // mainWindow.webContents.openDevTools();

    mainWindow.on('closed', () => {
      mainWindow = null;
    });

    // エラーハンドリング
    mainWindow.webContents.on('crashed', () => {
      console.error('ウィンドウがクラッシュしました');
    });
  } catch (error) {
    console.error('ウィンドウの作成に失敗しました:', error);
  }
}

// アプリケーションの準備ができたらウィンドウを作成
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    // macOSでは、ドックアイコンがクリックされ、他にウィンドウがない場合、
    // アプリケーションでウィンドウを再作成するのが一般的です。
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
}).catch((error) => {
  console.error('アプリケーションの起動に失敗しました:', error);
});

// すべてのウィンドウが閉じられたときに終了（macOSとLinuxを除く）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});