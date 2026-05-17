# -*- coding: utf-8 -*-
from pathlib import Path

BASE = Path(__file__).parent

def d(s):
    return s.replace("__D__", "div")

restaurant = d(r'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>商家详情 - 外卖通</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="css/custom.css" />
</head>
<body class="bg-gray-100">
  <__D__ class="app-shell bg-white min-h-screen flex flex-col">
    <__D__ class="status-bar text-gray-900 bg-white border-b border-gray-50">
      <span data-status-time>9:41</span>
      <__D__ class="text-xs text-gray-400">5G 100%</__D__>
    </__D__>

    <header class="px-4 py-2 flex items-center justify-between bg-white border-b border-gray-50">
      <button id="back-btn" type="button" class="p-1"><svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg></button>
      <h1 class="font-bold text-gray-900">商家详情</h1>
      <button type="button" class="p-1"><svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg></button>
    </header>

    <__D__ class="px-4 py-3 bg-white border-b border-gray-100">
      <__D__ class="flex gap-3">
        <__D__ class="flex-1">
          <h2 class="text-lg font-bold text-gray-900">老成都串串香 (静安店)</h2>
          <p class="text-xs text-gray-500 mt-1"><span class="text-orange-500">★ 4.8</span> · 月售 2000+ · 约 35 分钟</p>
          <__D__ class="flex flex-wrap gap-1.5 mt-2">
            <span class="text-[10px] px-2 py-0.5 rounded bg-red-50 text-red-500 border border-red-100">满30减5</span>
            <span class="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-blue-500 border border-blue-100">首单立减15</span>
            <span class="text-[10px] px-2 py-0.5 rounded bg-green-50 text-green-600 border border-green-100">支持自取</span>
          </__D__>
          <button type="button" class="mt-2 w-full flex items-center justify-between text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2">
            <span>🕐 公告：新店开业，全场菜品八折优惠！</span>
            <span>›</span>
          </button>
        </__D__>
        <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=120&h=120&fit=crop" alt="店铺" class="w-14 h-14 rounded-full object-cover shrink-0 border border-gray-100" />
      </__D__>
    </__D__>

    <__D__ class="flex flex-1 overflow-hidden min-h-0">
      <aside class="w-20 bg-gray-100 shrink-0 overflow-y-auto hide-scrollbar">
        <button type="button" data-category="hot" class="category-active w-full py-4 px-1 text-xs text-center bg-white text-blue-500 font-semibold">人气热销</button>
        <button type="button" data-category="sale" class="w-full py-4 px-1 text-xs text-center text-gray-500">特价优惠</button>
        <button type="button" data-category="main" class="w-full py-4 px-1 text-xs text-center text-gray-500">精致主食</button>
        <button type="button" data-category="snack" class="w-full py-4 px-1 text-xs text-center text-gray-500">精选小食</button>
        <button type="button" data-category="drink" class="w-full py-4 px-1 text-xs text-center text-gray-500">清凉饮品</button>
      </aside>

      <main class="flex-1 overflow-y-auto hide-scrollbar pb-28" id="menu-scroll">
        <section id="section-hot" class="mb-2">
          <h3 class="font-bold text-gray-900 px-3 pt-3 text-sm">人气热销</h3>
          <p class="text-xs text-gray-400 px-3 pb-2">大家都在买</p>

          <article class="flex gap-3 px-3 py-3 border-b border-gray-50">
            <__D__ class="relative w-20 h-20 shrink-0">
              <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop" class="w-20 h-20 rounded-lg object-cover" alt="" />
              <span class="absolute top-0 left-0 bg-orange-500 text-white text-[10px] px-1 rounded-tl-lg rounded-br">爆款</span>
            </__D__>
            <__D__ class="flex-1 min-w-0">
              <h4 class="font-semibold text-sm text-gray-900">招牌麻辣红油锅底</h4>
              <p class="text-xs text-gray-400 mt-0.5">秘制香料熬制，麻辣鲜香</p>
              <p class="text-xs text-gray-400 mt-1">月售 520 · 赞 128</p>
              <__D__ class="flex justify-between items-center mt-2">
                <span class="text-blue-500 font-bold">¥38</span>
                <__D__ data-qty-wrap="pot"></__D__>
              </__D__>
            </__D__>
          </article>

          <article class="flex gap-3 px-3 py-3 border-b border-gray-50">
            <__D__ class="relative w-20 h-20 shrink-0">
              <img src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&h=200&fit=crop" class="w-20 h-20 rounded-lg object-cover" alt="" />
              <span class="absolute top-0 left-0 bg-orange-500 text-white text-[10px] px-1 rounded-tl-lg rounded-br">爆款</span>
            </__D__>
            <__D__ class="flex-1">
              <h4 class="font-semibold text-sm">手工现切雪花牛肉</h4>
              <p class="text-xs text-gray-400 mt-0.5">新鲜现切，口感嫩滑</p>
              <p class="text-xs text-gray-400 mt-1">月售 380 · 赞 96</p>
              <__D__ class="flex justify-between items-center mt-2">
                <span class="text-blue-500 font-bold">¥58</span>
                <__D__ data-qty-wrap="beef"></__D__>
              </__D__>
            </__D__>
          </article>

          <article class="flex gap-3 px-3 py-3 border-b border-gray-50">
            <img src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200&h=200&fit=crop" class="w-20 h-20 rounded-lg object-cover shrink-0" alt="" />
            <__D__ class="flex-1">
              <h4 class="font-semibold text-sm">秘制脆爽毛肚</h4>
              <p class="text-xs text-gray-400 mt-0.5">七上八下，脆嫩爽口</p>
              <p class="text-xs text-gray-400 mt-1">月售 290 · 赞 72</p>
              <__D__ class="flex justify-between items-center mt-2">
                <span class="text-blue-500 font-bold">¥32</span>
                <__D__ data-qty-wrap="tripe"></__D__>
              </__D__>
            </__D__>
          </article>

          <article class="flex gap-3 px-3 py-3 border-b border-gray-50">
            <img src="https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&h=200&fit=crop" class="w-20 h-20 rounded-lg object-cover shrink-0" alt="" />
            <__D__ class="flex-1">
              <h4 class="font-semibold text-sm">鲜嫩脆笋片</h4>
              <p class="text-xs text-gray-400 mt-0.5">山野鲜笋，清甜爽脆</p>
              <p class="text-xs text-gray-400 mt-1">月售 156 · 赞 34</p>
              <__D__ class="flex justify-between items-center mt-2">
                <span class="text-blue-500 font-bold">¥12</span>
                <__D__ data-qty-wrap="bamboo"></__D__>
              </__D__>
            </__D__>
          </article>
        </section>

        <section id="section-main" class="mb-2">
          <h3 class="font-bold text-gray-900 px-3 pt-4 text-sm">精致主食</h3>
          <article class="flex gap-3 px-3 py-3 border-b border-gray-50">
            <img src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop" class="w-20 h-20 rounded-lg object-cover shrink-0" alt="" />
            <__D__ class="flex-1">
              <h4 class="font-semibold text-sm">扬州黄金炒饭</h4>
              <p class="text-xs text-gray-400 mt-0.5">粒粒分明，香气四溢</p>
              <p class="text-xs text-gray-400 mt-1">月售 210 · 赞 45</p>
              <__D__ class="flex justify-between items-center mt-2">
                <span class="text-blue-500 font-bold">¥18</span>
                <__D__ data-qty-wrap="rice"></__D__>
              </__D__>
            </__D__>
          </article>
        </section>
      </main>
    </__D__>

    <__D__ class="fixed bottom-0 left-0 right-0 z-40 cart-bar">
      <__D__ class="max-w-[430px] mx-auto px-4 pb-2">
        <__D__ class="bg-gray-900 rounded-full flex items-center shadow-xl overflow-hidden">
          <__D__ class="relative pl-4 pr-2 py-3">
            <__D__ class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
            </__D__>
            <span id="cart-badge" class="absolute -top-0.5 left-8 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
          </__D__>
          <__D__ class="flex-1 py-2">
            <__D__ class="flex items-baseline gap-2">
              <span id="cart-total" class="text-white font-bold text-lg">¥48.5</span>
              <span id="cart-original" class="text-gray-400 text-xs line-through">¥63.5</span>
            </__D__>
            <p id="cart-delivery" class="text-gray-400 text-[10px]">另需配送费 ¥3.5</p>
          </__D__>
          <button id="checkout-btn" type="button" class="bg-blue-500 text-white font-semibold px-6 py-4 shrink-0">去结算</button>
        </__D__>
      </__D__>
    </__D__>
  </__D__>
  <script src="js/app.js"></script>
  <script src="js/restaurant.js"></script>
</body>
</html>
''')

checkout = d(r'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>提交订单 - 外卖通</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="css/custom.css" />
</head>
<body class="bg-gray-100">
  <__D__ class="app-shell bg-gray-50 min-h-screen pb-32">
    <header class="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100 sticky top-0 z-20">
      <button id="back-btn" type="button" class="p-1"><svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg></button>
      <h1 class="font-bold text-gray-900">提交订单</h1>
      <button type="button" class="p-1 text-gray-500 text-lg">⋮</button>
    </header>

    <main class="px-4 pt-3 space-y-3">
      <section class="bg-white rounded-xl p-4 shadow-sm">
        <button type="button" class="w-full text-left flex gap-3 items-start">
          <svg class="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg>
          <__D__ class="flex-1">
            <__D__ class="flex justify-between items-center">
              <h2 class="font-bold text-gray-900">陆家嘴金融中心A座</h2>
              <span class="text-gray-300">›</span>
            </__D__>
            <p class="text-xs text-gray-500 mt-1">上海市浦东新区银城中路68号 18楼1805室</p>
            <p class="text-xs text-gray-600 mt-1">张先生 138****8888</p>
          </__D__>
        </button>
        <__D__ class="border-t border-gray-100 mt-3 pt-3 flex items-center justify-between text-sm">
          <__D__ class="flex items-center gap-2 text-gray-700">
            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            立即配送：预计 12:35 送达
          </__D__>
          <button type="button" class="text-indigo-500 text-sm">修改</button>
        </__D__>
      </section>

      <section class="bg-white rounded-xl p-4 shadow-sm">
        <h3 class="font-bold text-gray-900 text-sm mb-2">商家：味千拉面</h3>
        <__D__ id="order-items"></__D__>
        <__D__ class="border-t border-gray-100 mt-2 pt-2 space-y-2 text-sm text-gray-600">
          <__D__ class="flex justify-between"><span>打包费</span><span>¥2.00</span></__D__>
          <__D__ class="flex justify-between"><span>配送费</span><span>¥5.00</span></__D__>
          <button type="button" class="flex justify-between w-full text-left items-center">
            <span class="flex items-center gap-1"><span class="text-red-400">🧧</span> 红包/抵用券</span>
            <span class="text-red-500 font-medium">-¥10.00 ›</span>
          </button>
        </__D__>
      </section>

      <section class="bg-white rounded-xl p-4 shadow-sm space-y-4">
        <__D__>
          <p class="text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">💳 支付方式</p>
          <__D__ class="flex gap-2">
            <button type="button" data-pay="wechat" class="flex-1 py-2 rounded-lg text-sm font-medium bg-[#07C160] text-white">微信支付</button>
            <button type="button" data-pay="alipay" class="flex-1 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 bg-white">支付宝</button>
          </__D__>
        </__D__>
        <__D__>
          <p class="text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">📝 订单备注</p>
          <textarea rows="3" placeholder="请输入您的特殊要求（如：不吃香菜、放门口等）" class="w-full bg-gray-50 rounded-lg p-3 text-sm text-gray-600 outline-none resize-none border border-gray-100"></textarea>
        </__D__>
      </section>

      <p class="text-center text-[10px] text-gray-400 flex items-center justify-center gap-1 pb-2">
        <span>🛡️</span> 支付环境已加密，请放心下单
      </p>
    </main>

    <footer class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 checkout-footer z-30">
      <__D__ class="max-w-[430px] mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <__D__>
          <p id="discount-text" class="text-red-500 text-xs">已优惠 ¥10.00</p>
          <p class="text-xl font-bold text-gray-900">合计 <span id="order-total">¥63.00</span></p>
          <p class="text-[10px] text-gray-400">支付即同意《用户服务协议》</p>
        </__D__>
        <button id="confirm-btn" type="button" class="bg-indigo-500 text-white font-semibold px-8 py-3 rounded-full shrink-0 shadow-lg">确认下单</button>
      </__D__>
    </footer>
  </__D__>
  <script src="js/app.js"></script>
  <script src="js/checkout.js"></script>
</body>
</html>
''')

(BASE / "restaurant.html").write_text(restaurant, encoding="utf-8")
(BASE / "checkout.html").write_text(checkout, encoding="utf-8")
print("done")
