import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar } from './components/Calendar';
import { Waves, Cpu, BookOpen, Monitor, Sunset, Zap, Heart, Cloud, CheckCircle, Type, ArrowRight, Layout, Palette, Component, MapPin, Phone, Mail, Users, MessageSquare } from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  // Locked to Ocean Breeze
  const theme = 'ocean-breeze';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  return (
    <div className="min-h-screen relative font-sans">
      {/* Sandy Beach Background */}
      <div className="fixed inset-0 z-[-1]">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80"
          alt="Sandy Beach"
          className="w-full h-full object-cover opacity-15"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/30 to-bg" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b theme-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Waves className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight leading-none">PCはまかぜ</span>
              <span className="text-[10px] theme-primary font-bold uppercase tracking-widest mt-1">Civic Tech Group</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest opacity-70">
            <a href="#about" className="hover:theme-primary transition-colors">私たちについて</a>
            <a href="#activities" className="hover:theme-primary transition-colors">活動内容</a>
            <a href="#calendar" className="hover:theme-primary transition-colors">カレンダー</a>
            <a href="#contact" className="hover:theme-primary transition-colors">お問い合わせ</a>
          </div>
          <button className="hidden sm:block px-6 py-2.5 bg-primary text-white text-sm font-bold theme-radius shadow-lg shadow-primary/20 hover:translate-y-[-1px] transition-transform">
            入会案内
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6">
                <Zap className="w-3.5 h-3.5" />
                <span>地域密着型IT支援プロジェクト</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-bold leading-[0.85] mb-8 tracking-tighter">
                デジタルで、<br />
                暮らしに<span className="theme-primary italic">彩り</span>を。
              </h1>
              <p className="text-xl opacity-80 mb-10 leading-relaxed">
                「パソコンが難しそう」「スマホの使い方がわからない」そんな悩みはありませんか？
                PCはまかぜは、地域の皆様がデジタルの力を味方につけ、より豊かな生活を送れるようサポートするボランティア団体です。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-10 py-5 border-2 theme-border font-bold theme-radius hover:bg-black/5 transition-colors flex items-center justify-center gap-2 text-lg">
                  次回の教室を予約する <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-10 py-5 border-2 theme-border font-bold theme-radius hover:bg-black/5 transition-colors text-lg">
                  活動実績を見る
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-3">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80" 
                  alt="PC Class" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-8 theme-radius theme-shadow border theme-border max-w-xs -rotate-3">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">500+</div>
                    <div className="text-xs opacity-50 font-bold uppercase tracking-widest">累計参加者数</div>
                  </div>
                </div>
                <p className="text-sm opacity-70 leading-relaxed">
                  「はまかぜのおかげで、孫とビデオ通話ができるようになりました！」
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-white/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold tracking-tight mb-4">私たちについて</h2>
              <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: Heart, title: '地域貢献', desc: '地元の皆様に寄り添ったITサポートを提供し、デジタルデバイドの解消を目指します。' },
                { icon: Cpu, title: '技術学習', desc: '最新のテクノロジーを楽しく、分かりやすく。初心者から上級者まで学べる環境を整えています。' },
                { icon: Cloud, title: '交流の場', desc: '世代を超えた新しい繋がりを大切にし、地域コミュニティの活性化に貢献します。' },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 theme-card theme-border border theme-radius theme-shadow text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="opacity-70 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Activities & Calendar */}
        <section id="activities" className="py-24 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7 space-y-12">
              <div>
                <h2 className="text-4xl font-bold tracking-tight mb-8">主な活動内容</h2>
                <div className="space-y-6">
                  {[
                    { title: '初心者向けパソコン教室', desc: '電源の入れ方からインターネット、メールの使い方まで丁寧に教えます。', icon: Monitor },
                    { title: 'スマートフォン相談会', desc: 'LINEの使い方や写真の撮り方など、スマホの「困った」を解決します。', icon: Phone },
                    { title: 'シニア向けデジタル活用', desc: 'オンラインショッピングや行政手続きなど、生活に役立つデジタル活用を支援。', icon: CheckCircle },
                  ].map((act, i) => (
                    <div key={i} className="flex gap-6 p-6 theme-card theme-border border theme-radius theme-shadow">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex-shrink-0 flex items-center justify-center text-primary">
                        <act.icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">{act.title}</h4>
                        <p className="opacity-70 text-sm leading-relaxed">{act.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 bg-primary/5 theme-radius border-2 border-dashed theme-border">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 theme-primary" />
                  出張サポートも受付中
                </h4>
                <p className="text-sm opacity-70 leading-relaxed mb-6">
                  ご自宅や集会所への出張サポートも行っております。お気軽にご相談ください。
                </p>
                <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  お問い合わせはこちら <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div id="calendar" className="lg:col-span-5 space-y-8">
              <div className="text-center lg:text-left">
                <h2 className="text-4xl font-bold tracking-tight mb-4">活動カレンダー</h2>
                <p className="opacity-60 text-sm mb-8">
                  次回の教室やイベントの予定をご確認いただけます。
                </p>
              </div>
              <Calendar />
              <div className="p-6 theme-card theme-border border theme-radius theme-shadow">
                <h5 className="font-bold mb-4">今月の注目イベント</h5>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="font-bold">3/25:</span>
                    <span className="opacity-70">春のデジカメ散歩会</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="font-bold">3/28:</span>
                    <span className="opacity-70">スマホで確定申告相談</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 bg-white/50 backdrop-blur-sm theme-fg">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold tracking-tight mb-8">お問い合わせ</h2>
              <p className="text-lg opacity-80 mb-12 leading-relaxed">
                活動への参加希望、サポートのご依頼、ボランティアスタッフへの応募など、
                どんなことでもお気軽にお問い合わせください。
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs opacity-50 font-bold uppercase tracking-widest">お電話</div>
                    <div className="text-xl font-bold">090-4465-0891</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs opacity-50 font-bold uppercase tracking-widest">メール</div>
                    <div className="text-xl font-bold">pc.hamakaze.003@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs opacity-50 font-bold uppercase tracking-widest">主な活動拠点</div>
                    <div className="text-xl font-bold">なか区民活動センター</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white theme-fg p-10 theme-radius shadow-2xl border theme-border">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">お名前</label>
                    <input type="text" className="w-full p-3 bg-black/5 border-none theme-radius focus:ring-2 focus:ring-primary outline-none theme-fg" placeholder="山田 太郎" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">メールアドレス</label>
                    <input type="email" className="w-full p-3 bg-black/5 border-none theme-radius focus:ring-2 focus:ring-primary outline-none theme-fg" placeholder="example@mail.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-50">お問い合わせ内容</label>
                  <textarea rows={4} className="w-full p-3 bg-black/5 border-none theme-radius focus:ring-2 focus:ring-primary outline-none resize-none theme-fg" placeholder="ご自由に入力してください" />
                </div>
                <button className="w-full py-4 border-2 theme-border font-bold theme-radius hover:bg-black/5 transition-colors theme-fg">
                  メッセージを送信する
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t theme-border bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <Waves className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight">PCはまかぜ</span>
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest opacity-50">
            <a href="#" className="hover:theme-primary transition-colors">プライバシーポリシー</a>
            <a href="#" className="hover:theme-primary transition-colors">利用規約</a>
            <a href="#" className="hover:theme-primary transition-colors">サイトマップ</a>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-30">
            © 2024 PC Hamakaze Civic Tech Group.
          </p>
        </div>
      </footer>
    </div>
  );
}
