import React, { useState } from 'react';

type DeploymentMethod = 'VERCEL' | 'GITHUB_PAGES' | 'NETLIFY';

const DeploymentTutorial: React.FC = () => {
  const [method, setMethod] = useState<DeploymentMethod>('VERCEL');
  const [username, setUsername] = useState('your-username');
  const [repoName, setRepoName] = useState('mindful-journey');

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-200">
        <div className="bg-stone-800 text-white p-8">
          <h2 className="text-3xl font-serif font-bold mb-4">網站發佈指南</h2>
          <p className="text-stone-300 mb-6 leading-relaxed">
            恭喜你完成了正念網站！現在，讓我們把它放到網路上與世界分享。<br/>
            請選擇一種您喜歡的發佈方式：
          </p>

          {/* Method Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-stone-600 pb-1">
            <button
              onClick={() => setMethod('VERCEL')}
              className={`px-4 py-2 rounded-t-lg font-medium transition-colors ${
                method === 'VERCEL'
                  ? 'bg-sage-600 text-white'
                  : 'bg-stone-700 text-stone-400 hover:bg-stone-600'
              }`}
            >
              1. Vercel (推薦/含AI設定)
            </button>
            <button
              onClick={() => setMethod('GITHUB_PAGES')}
              className={`px-4 py-2 rounded-t-lg font-medium transition-colors ${
                method === 'GITHUB_PAGES'
                  ? 'bg-sage-600 text-white'
                  : 'bg-stone-700 text-stone-400 hover:bg-stone-600'
              }`}
            >
              2. GitHub Pages (標準)
            </button>
            <button
              onClick={() => setMethod('NETLIFY')}
              className={`px-4 py-2 rounded-t-lg font-medium transition-colors ${
                method === 'NETLIFY'
                  ? 'bg-sage-600 text-white'
                  : 'bg-stone-700 text-stone-400 hover:bg-stone-600'
              }`}
            >
              3. Netlify (免指令拖放)
            </button>
          </div>
        </div>
        
        {/* Content Area */}
        <div className="p-8 space-y-8">
          
          {/* Common Pre-requisite for Code Transfer */}
          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 text-amber-800 text-sm">
            <p className="font-bold mb-1">⚠️ 必讀：第一步都是一樣的</p>
            在開始之前，請確保您已將此網頁上的程式碼（App.tsx, components, constants...等）
            複製到您電腦本機的 Vite 專案中。如果您還沒在本機建立專案，請先執行：
            <code className="bg-amber-100 px-1 ml-1 rounded">npm create vite@latest {repoName} -- --template react-ts</code>
          </div>

          {method === 'VERCEL' && (
            <div className="animate-fade-in space-y-8">
              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">1</span>
                  準備：上傳程式碼到 GitHub
                </h3>
                <p className="text-stone-600 mb-3">Vercel 需要讀取您的 GitHub 儲存庫。請先將電腦上的程式碼推送到 GitHub：</p>
                <div className="bg-stone-900 text-stone-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                  <p>git init</p>
                  <p>git add .</p>
                  <p>git commit -m "Initial commit"</p>
                  <p className="text-stone-500"># 請先去 GitHub 網站按 "New Repository" 建立倉庫</p>
                  <p>git remote add origin https://github.com/{username}/{repoName}.git</p>
                  <p>git push -u origin main</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">2</span>
                  登入並匯入專案
                </h3>
                <ol className="list-decimal list-inside space-y-3 text-stone-700 ml-2">
                  <li>前往 <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-blue-600 underline font-bold">Vercel.com</a> 並註冊 (<strong>強烈建議直接使用 GitHub 帳號登入</strong>)。</li>
                  <li>登入後，點擊儀表板右上角的白色按鈕 <strong>"Add New..."</strong>，選擇 <strong>"Project"</strong>。</li>
                  <li>您會看到左側有 "Import Git Repository" 的列表，找到您剛剛上傳的 <code className="bg-stone-100 px-1 rounded font-bold">{repoName}</code>。</li>
                  <li>點擊該專案旁邊的黑色按鈕 <strong>Import</strong>。</li>
                </ol>
              </section>

              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">3</span>
                  關鍵設定：環境變數 (Environment Variables)
                </h3>
                <div className="bg-red-50 border border-red-200 p-4 rounded-lg text-red-800 text-sm mb-4">
                  <strong>🔥 非常重要：</strong> 為了讓 AI 正念導師功能正常運作，您必須在這裡設定 API Key。
                </div>
                <ul className="list-disc list-inside space-y-2 text-stone-700 ml-2">
                  <li>在 "Configure Project" 頁面中，點擊展開 <strong>Environment Variables</strong> 選項。</li>
                  <li>在 <strong>Key</strong> 的欄位輸入：<code className="font-mono bg-stone-100 px-2 py-1 rounded">API_KEY</code></li>
                  <li>在 <strong>Value</strong> 的欄位輸入：您的 Google Gemini API Key (以 <code className="font-mono text-xs">AIza</code> 開頭的那串)。</li>
                  <li>點擊右側的 <strong>Add</strong> 按鈕。</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">4</span>
                  部署完成
                </h3>
                <p className="text-stone-600 mb-3">
                  確認所有設定無誤後，點擊下方的大按鈕 <strong>Deploy</strong>。<br/>
                  Vercel 會開始跑進度條（Building），大約等待 1 分鐘，當畫面撒花並顯示 "Congratulations!" 時就成功了。
                </p>
                <div className="bg-green-50 text-green-800 p-4 rounded-lg text-sm flex gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <strong>小撇步：</strong> 
                    之後如果您想修改網站內容（例如改指導語、換顏色），只要在電腦上修改完，執行 
                    <code className="bg-white px-1 mx-1 rounded border">git push</code>，
                    Vercel 就會自動偵測並更新網站，不需要重新操作這些步驟！
                  </div>
                </div>
              </section>
            </div>
          )}

          {method === 'GITHUB_PAGES' && (
            <div className="animate-fade-in space-y-8">
              <div className="bg-stone-100 p-4 rounded-lg mb-6">
                 <div className="flex gap-4 mb-4">
                  <div className="flex-1">
                    <label className="block text-xs uppercase tracking-wider text-stone-500 mb-1">GitHub 帳號</label>
                    <input 
                      type="text" 
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded px-3 py-2 text-stone-800 outline-none"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs uppercase tracking-wider text-stone-500 mb-1">專案名稱</label>
                    <input 
                      type="text" 
                      value={repoName}
                      onChange={(e) => setRepoName(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded px-3 py-2 text-stone-800 outline-none"
                    />
                  </div>
                </div>
              </div>

              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">1</span>
                  安裝與設定
                </h3>
                <p className="text-stone-600 mb-2">在專案終端機執行：</p>
                <div className="bg-stone-900 text-stone-100 p-3 rounded-lg font-mono text-sm mb-4">
                  npm install gh-pages --save-dev
                </div>
                <p className="text-stone-600 mb-2">修改 <code className="bg-stone-100 px-1 rounded">package.json</code>：</p>
                <div className="bg-stone-50 border border-stone-200 p-4 rounded-lg font-mono text-xs overflow-x-auto">
<pre>{`{
  "homepage": "https://${username}.github.io/${repoName}",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist",
    ...
  }
}`}</pre>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">2</span>
                  設定 Vite Base
                </h3>
                <p className="text-stone-600 mb-2">修改 <code className="bg-stone-100 px-1 rounded">vite.config.ts</code>：</p>
                <div className="bg-stone-50 border border-stone-200 p-4 rounded-lg font-mono text-xs overflow-x-auto">
<pre>{`export default defineConfig({
  plugins: [react()],
  base: '/${repoName}/', // 重要！
})`}</pre>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">3</span>
                  部署
                </h3>
                <div className="bg-stone-900 text-stone-100 p-4 rounded-lg font-mono text-sm">
                  <p>git init</p>
                  <p>git remote add origin https://github.com/{username}/{repoName}.git</p>
                  <p>npm run deploy</p>
                </div>
                <p className="text-red-600 text-sm mt-2">注意：GitHub Pages 較難設定 API Key 隱藏，建議僅用於測試或使用 Vercel。</p>
              </section>
            </div>
          )}

          {method === 'NETLIFY' && (
            <div className="animate-fade-in space-y-8">
              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">1</span>
                  在本機打包 (Build)
                </h3>
                <p className="text-stone-600 mb-3">
                  如果你不想設定 Git，可以直接在電腦上生成網站檔案。在終端機輸入：
                </p>
                <div className="bg-stone-900 text-stone-100 p-4 rounded-lg font-mono text-sm">
                  npm run build
                </div>
                <p className="text-stone-600 mt-3">
                  成功後，你的專案資料夾內會出現一個名為 <code className="bg-stone-100 px-1 rounded font-bold">dist</code> 的資料夾。這就是你的完整網站。
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">2</span>
                  拖曳上傳
                </h3>
                <ol className="list-decimal list-inside space-y-3 text-stone-700 ml-2">
                  <li>前往 <a href="https://app.netlify.com/drop" target="_blank" rel="noreferrer" className="text-blue-600 underline font-bold">Netlify Drop</a>。</li>
                  <li>登入或註冊後，你會看到一個虛線框框區域。</li>
                  <li>將剛剛產生的 <code className="bg-stone-100 px-1 rounded font-bold">dist</code> 資料夾，直接用滑鼠拖曳到該區域中。</li>
                </ol>
              </section>

              <section>
                <h3 className="text-xl font-bold text-sage-800 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-sage-600 text-white flex items-center justify-center text-sm">3</span>
                  完成
                </h3>
                <p className="text-stone-600">
                  上傳完成後，Netlify 會立刻給你一個隨機網址。
                  <br/><span className="text-red-500 text-sm">注意：這種拖曳方式無法設定環境變數，AI 功能可能會失效。若需 AI 功能，建議使用 Vercel。</span>
                </p>
              </section>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default DeploymentTutorial;
