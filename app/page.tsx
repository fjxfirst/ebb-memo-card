import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-black">
      <header className="w-full p-4 flex justify-between items-center max-w-4xl mx-auto">
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">EBB 记忆卡片</h1>
        <nav className="flex gap-4">
          <Link
            href="/create"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            创建卡片
          </Link>
          <Link
            href="/profile"
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-800"
          >
            个人中心
          </Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            艾宾浩斯记忆卡片
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
            四评级学习流程（忘记 / 困难 / 良好 / 简单），结合艾宾浩斯间隔复习，让记忆更高效
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 w-full mb-12">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <div className="text-3xl mb-4">📝</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">创建卡片</h3>
            <p className="text-gray-600 dark:text-gray-400">
              输入问题和答案，创建你的记忆卡片库
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <div className="text-3xl mb-4">🧠</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">间隔学习</h3>
            <p className="text-gray-600 dark:text-gray-400">
              每次学习按窗口轮次推进，全部卡片至少一次「简单」才算完成
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">追踪进度</h3>
            <p className="text-gray-600 dark:text-gray-400">
              今日待复习与掌握情况实时可见，学习路径更清晰
            </p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700 w-full mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">使用教程</h3>
          <ol className="space-y-4 text-gray-600 dark:text-gray-300">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">1</span>
              <span>点击上方「创建卡片」按钮，开始添加你的第一张卡片</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">2</span>
              <span>输入卡片正面（问题/提示）和背面（答案/详解）</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">3</span>
              <span>创建完成后点击「保存并开始学习」，进入学习模式</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">4</span>
              <span>查看答案后，根据记忆情况选择「忘记 / 困难 / 良好 / 简单」</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">5</span>
              <span>系统会按最差评级安排下次复习；会话内全部卡片至少一次「简单」后完成今日学习</span>
            </li>
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/create"
            className="px-8 py-4 bg-blue-600 text-white text-lg font-medium rounded-xl hover:bg-blue-700 transition-colors text-center"
          >
            开始创建卡片
          </Link>
          <Link
            href="/study"
            className="px-8 py-4 border-2 border-blue-600 text-blue-600 text-lg font-medium rounded-xl hover:bg-blue-50 transition-colors dark:text-blue-400 dark:border-blue-400 dark:hover:bg-gray-800 text-center"
          >
            进入学习页
          </Link>
        </div>
      </main>

      <footer className="w-full py-6 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>艾宾浩斯遗忘曲线 - 科学记忆，从未如此简单</p>
      </footer>
    </div>
  );
}
