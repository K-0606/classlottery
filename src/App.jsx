import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trash2,
  Users,
  Trophy,
  Play,
  Settings2,
  ChevronDown,
} from "lucide-react";
import confetti from "canvas-confetti";

const App = () => {
  const [students, setStudents] = useState(
    Array.from({ length: 29 }, (_, i) => ({ id: i + 1, tickets: 0 }))
  );
  const [pool, setPool] = useState([]);
  const [winners, setWinners] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastWinner, setLastWinner] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  const updateTicket = (id, count) => {
    const val = Math.max(0, Math.min(3, parseInt(count) || 0));
    setStudents(
      students.map((s) => (s.id === id ? { ...s, tickets: val } : s))
    );
  };

  const generatePool = () => {
    let newPool = [];
    students.forEach((s) => {
      for (let i = 0; i < s.tickets; i++) {
        newPool.push({ ballId: `${s.id}-${i}`, studentId: s.id });
      }
    });
    setPool(newPool);
    setWinners([]);
    setLastWinner(null);
    setShowSettings(false);
  };

  const draw = () => {
    if (pool.length === 0) return;
    setIsDrawing(true);
    setLastWinner(null);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * pool.length);
      const picked = pool[randomIndex];

      setPool(pool.filter((_, i) => i !== randomIndex));
      setWinners([picked.studentId, ...winners]);
      setLastWinner(picked.studentId);
      setIsDrawing(false);

      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#fbbf24", "#3b82f6", "#ef4444"],
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10 font-sans text-slate-800 flex flex-col items-center">
      {/* 1. 標題與設定區 - 限制最大寬度並置中 */}
      <div className="w-full max-w-6xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">
            四年六班 <span className="text-blue-600">抽籤系統</span> 😊
          </h1>
        </header>

        <div className="mb-8 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
          >
            <div className="flex items-center gap-2 font-bold text-slate-700">
              <Settings2 size={20} /> 設定每人抽籤機會 (0-3次)
            </div>
            <motion.div animate={{ rotate: showSettings ? 180 : 0 }}>
              <ChevronDown size={20} />
            </motion.div>
          </button>

          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                className="overflow-hidden"
              >
                <div className="p-6">
                  <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-10 gap-3 max-h-64 overflow-y-auto p-1">
                    {students.map((s) => (
                      <div
                        key={s.id}
                        className="flex flex-col items-center p-2 bg-slate-50 rounded-xl border border-slate-100"
                      >
                        <span className="text-xs font-bold text-slate-400 mb-1">
                          {s.id}
                        </span>
                        <input
                          type="number"
                          value={s.tickets}
                          onChange={(e) => updateTicket(s.id, e.target.value)}
                          className="w-full text-center font-bold bg-white border rounded shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
                        />
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={generatePool}
                    className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition transform active:scale-[0.98] shadow-lg shadow-blue-100"
                  >
                    確認更新，將球放入籤筒！
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 2. 主舞台區 - MacBook Air 寬度下會橫向並排 */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row gap-8 items-stretch justify-center">
        {/* 左側：抽籤動畫區 - 使用 flex-grow 佔據主要空間 */}
        <div className="flex-[2] bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200 flex flex-col items-center justify-center min-h-[500px] relative">
          <div className="absolute top-6 left-6 flex items-center gap-2 text-slate-400 font-bold">
            <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse" />
            籤筒內剩餘：{pool.length}
          </div>

          {/* 籤筒視覺視覺效果 */}
          {/* 籤筒視覺視覺效果 - 調整為自動長高並讓所有球顯示 */}
        <div className="w-full max-w-md min-h-[320px] border-b-[12px] border-x-[12px] border-slate-200 rounded-b-[60px] relative flex flex-wrap justify-center items-end p-6 gap-2 bg-slate-50/50 shadow-inner mt-4">
          <AnimatePresence>
            {pool.map((ball) => (
              <motion.div
                key={ball.ballId}
                layout
                initial={{ y: -400, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -300, scale: 2, opacity: 0 }}
                // 如果球非常多，這裡把球縮小一點點 (從 w-10 改成 w-8)
                className={`bg-gradient-to-tr from-orange-500 to-yellow-400 rounded-full flex items-center justify-center text-white font-black shadow-lg ${
                  pool.length > 50 ? 'w-7 h-7 text-[10px]' : 'w-9 h-9 text-xs'
                }`}
              >
                {ball.studentId}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {pool.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-slate-300 font-bold italic">
              請先放入籤球
            </div>
          )}
        </div>

          {/* 抽籤按鈕 */}
          <button
            disabled={pool.length === 0 || isDrawing}
            onClick={draw}
            className={`mt-10 flex items-center gap-3 px-12 py-5 rounded-full font-black text-2xl transition-all transform active:scale-90 shadow-2xl ${
              pool.length === 0
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-yellow-400 text-slate-800 hover:bg-yellow-500 hover:-translate-y-1"
            }`}
          >
            {isDrawing ? (
              "抽籤中..."
            ) : (
              <>
                <Play fill="currentColor" size={24} /> 開始抽籤
              </>
            )}
          </button>

          {/* 中獎大特寫彈窗 - 增加點擊關閉功能 */}
          <AnimatePresence>
            {lastWinner && !isDrawing && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                // 點擊背景或號碼就會消失
                onClick={() => setLastWinner(null)}
                className="absolute inset-0 flex flex-col items-center justify-center bg-white/60 backdrop-blur-md rounded-3xl z-20 cursor-pointer"
              >
                <div className="bg-white border-[10px] border-yellow-400 w-64 h-64 md:w-80 md:h-80 rounded-full flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.2)]">
                  <span className="text-slate-400 font-bold text-xl mb-2">
                    恭喜中獎
                  </span>
                  <span className="text-[120px] md:text-[150px] font-black text-yellow-600 leading-none">
                    {lastWinner}
                  </span>
                  <span className="text-2xl font-bold text-slate-500 mt-2">
                    號
                  </span>
                </div>
                <p className="mt-6 text-slate-500 font-medium animate-pulse">
                  點擊任意處繼續抽籤
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 右側：中獎名單 - 固定寬度，與抽籤區等高 */}
        <div className="w-full md:w-80 bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 font-bold text-slate-700 text-lg">
              <Trophy size={22} className="text-yellow-500" /> 中獎記錄
            </div>
            <span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold text-slate-500">
              {winners.length} 人
            </span>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-3 min-h-[300px] md:max-h-[500px]">
            <AnimatePresence initial={false}>
              {winners.map((winId, index) => (
                <motion.div
                  key={winners.length - index}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"
                >
                  <span className="text-slate-400 text-xs font-bold">
                    第 {winners.length - index} 位
                  </span>
                  <span className="font-black text-2xl text-slate-700">
                    {winId} <span className="text-sm">號</span>
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
            {winners.length === 0 && (
              <div className="text-center py-20 text-slate-300 italic">
                尚無資料
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
