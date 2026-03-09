import React from 'react';
import { cn } from '../lib/utils';

export type ThemeId = 
  | 'ocean-breeze' 
  | 'tech-civic' 
  | 'editorial' 
  | 'retro-pc' 
  | 'sunset-luxury' 
  | 'brutalist' 
  | 'warm-community' 
  | 'misty-shore' 
  | 'minimal-utility' 
  | 'typographic';

interface Theme {
  id: ThemeId;
  name: string;
  description: string;
}

const themes: Theme[] = [
  { id: 'ocean-breeze', name: '潮風の調べ', description: '爽やかな海風を感じる、清潔感と透明感のあるデザイン' },
  { id: 'tech-civic', name: 'デジタル・ギルド', description: '精密なグリッドと等幅フォントによる、技術的な信頼感' },
  { id: 'editorial', name: 'はまかぜ新聞', description: '大胆な文字使いと余白を活かした、雑誌・新聞風スタイル' },
  { id: 'retro-pc', name: 'レトロ・フューチャー', description: '80年代のPCを彷彿とさせる、ネオンとダークマットな質感' },
  { id: 'sunset-luxury', name: '黄昏の海岸', description: '夕暮れ時の海辺のような、洗練された落ち着きと高級感' },
  { id: 'brutalist', name: '波打ち際の表現', description: 'ルールに縛られない、力強く前衛的なアートスタイル' },
  { id: 'warm-community', name: '陽だまりの広場', description: '人の温もりを感じる、有機的で柔らかなトーン' },
  { id: 'misty-shore', name: '霧の向こう側', description: '霧に包まれた海岸のような、幻想的で没入感のある世界' },
  { id: 'minimal-utility', name: '機能美の極致', description: '無駄を削ぎ落とした、使いやすさ第一のシンプルデザイン' },
  { id: 'typographic', name: '文字が語る海', description: '文字そのものが主役となる、モダンで構造的なレイアウト' },
];

interface ThemeSelectorProps {
  currentTheme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}

export function ThemeSelector({ currentTheme, onThemeChange }: ThemeSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-6">
      {themes.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={cn(
            "flex flex-col items-start p-4 text-left transition-all border-2 theme-radius",
            currentTheme === theme.id 
              ? "border-primary bg-primary/5 scale-[1.02] shadow-lg" 
              : "border-transparent bg-white/50 hover:bg-white/80"
          )}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-50 mb-1">
            パターン {themes.indexOf(theme) + 1}
          </span>
          <span className="font-bold text-base leading-tight mb-2">{theme.name}</span>
          <p className="text-[11px] opacity-70 leading-relaxed">{theme.description}</p>
        </button>
      ))}
    </div>
  );
}
