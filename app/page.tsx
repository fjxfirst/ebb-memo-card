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
            四评级学习流程（忘记 / 困难 / 良好 / 轻松），结合艾宾浩斯间隔复习，让记忆更高效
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
              直到全部卡片答对，本轮才算完成
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">追踪进度</h3>
            <p className="text-gray-600 dark:text-gray-400">
              掌握进度一目了然，复习安排心中有数
            </p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700 w-full mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">三步学会使用</h3>
          <ol className="space-y-4 text-gray-600 dark:text-gray-300">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">1</span>
              <span>创建卡片：点击「创建卡片」，输入问题和答案</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">2</span>
              <span>开始学习：点击「开始学习」，看问题想答案</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">3</span>
              <span>评价自己：根据回忆程度选择对应按钮</span>
            </li>
          </ol>
          <div className="mt-6 space-y-2 text-gray-500 dark:text-gray-400 text-sm">
            <p>完全不会 → 选「忘记」，稍后还会考你</p>
            <p>勉强想起 → 选「困难」，再练几次</p>
            <p>顺利答出 → 选「良好」，再过一遍巩固</p>
            <p>轻松秒答 → 选「轻松」，本轮通过</p>
          </div>
          <p className="mt-4 text-blue-600 dark:text-blue-400 font-medium">今天的目标：每张卡片都选一次「轻松」，才算全部掌握</p>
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
