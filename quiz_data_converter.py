#!/usr/bin/env python3
"""
PokerDrill クイズデータ変換スクリプト
テキスト形式のクイズデータをCSV/JSON/SQL形式に変換し、Supabaseへのインポート用に整形する。

使用方法:
    python3 quiz_data_converter.py input.txt output.csv
    python3 quiz_data_converter.py input.txt output.json --format json
    python3 quiz_data_converter.py input.txt output.sql --format sql
"""

import re
import csv
import json
import sys
from pathlib import Path
from typing import List, Optional
from dataclasses import dataclass, asdict


@dataclass
class QuizData:
    """クイズデータの構造"""
    quiz_id: str
    title: str
    category: str
    stack_depth: int
    num_players: int
    hero_position: str
    situation_text: str
    hero_hand: str
    option_a: str
    option_b: str
    option_c: Optional[str]
    correct_answer: str
    explanation: str


class QuizParser:
    """テキスト形式のクイズデータをパースするクラス"""
    
    # クイズの開始パターン（【クイズ09】など）
    QUIZ_START_PATTERN = r'【クイズ(\d+)】'
    
    # 状況説明の開始パターン
    SITUATION_PATTERN = r'状況:\s*(.+?)(?=アクション:|$)'
    
    # アクション（質問）の開始パターン
    ACTION_PATTERN = r'アクション:\s*(.+?)(?=あなたのハンドは|$)'
    
    # ハンドの開始パターン
    HAND_PATTERN = r'あなたのハンドは\s*(.+?)\s*。'
    
    # 選択肢のパターン（①, ②, ③）
    OPTION_PATTERN = r'([①②③])\s*(.+?)(?=\n[①②③]|\n解答:)'
    
    # 解答のパターン
    ANSWER_PATTERN = r'解答:\s*([①②③])\s*(.+?)(?=\n解説:|$)'
    
    # 解説のパターン
    EXPLANATION_PATTERN = r'解説:\s*(.+?)(?=\n【クイズ|\n\n【クイズ|$)'
    
    def __init__(self, text: str):
        """
        Args:
            text: クイズテキスト全体
        """
        self.text = text
        self.quizzes: List[QuizData] = []
    
    def parse(self) -> List[QuizData]:
        """テキストをパースしてクイズデータを抽出"""
        # クイズブロックを分割
        quiz_blocks = re.split(self.QUIZ_START_PATTERN, self.text)
        
        # 最初の要素は分割前のテキストなので削除
        quiz_ids = quiz_blocks[1::2]
        quiz_contents = quiz_blocks[2::2]
        
        for quiz_id, content in zip(quiz_ids, quiz_contents):
            try:
                quiz_data = self._parse_single_quiz(quiz_id, content)
                if quiz_data:
                    self.quizzes.append(quiz_data)
            except Exception as e:
                print(f"警告: クイズ{quiz_id}のパース中にエラーが発生しました: {e}", file=sys.stderr)
                continue
        
        return self.quizzes
    
    def _parse_single_quiz(self, quiz_id: str, content: str) -> Optional[QuizData]:
        """単一のクイズをパース"""
        
        # 状況説明を抽出
        situation_match = re.search(self.SITUATION_PATTERN, content, re.DOTALL)
        if not situation_match:
            return None
        situation_text = situation_match.group(1).strip()
        
        # スタック、人数、ポジションを状況から抽出
        stack_depth = self._extract_stack_depth(situation_text)
        num_players = self._extract_num_players(situation_text)
        hero_position = self._extract_position(situation_text)
        
        # ハンドを抽出
        hand_match = re.search(self.HAND_PATTERN, content)
        if not hand_match:
            return None
        hero_hand = hand_match.group(1).strip()
        
        # 選択肢を抽出
        options = self._extract_options(content)
        if len(options) < 2:
            return None
        
        # 解答を抽出
        answer_match = re.search(self.ANSWER_PATTERN, content, re.DOTALL)
        if not answer_match:
            return None
        correct_answer_symbol = answer_match.group(1)
        correct_answer = self._symbol_to_option_id(correct_answer_symbol)
        
        # 解説を抽出
        explanation_match = re.search(self.EXPLANATION_PATTERN, content, re.DOTALL)
        explanation = explanation_match.group(1).strip() if explanation_match else ""
        
        # カテゴリを推定
        category = self._infer_category(content)
        
        # タイトルを生成
        title = f"クイズ {quiz_id}: {hero_position} ポジション"
        
        return QuizData(
            quiz_id=quiz_id,
            title=title,
            category=category,
            stack_depth=stack_depth,
            num_players=num_players,
            hero_position=hero_position,
            situation_text=situation_text,
            hero_hand=hero_hand,
            option_a=options[0] if len(options) > 0 else "",
            option_b=options[1] if len(options) > 1 else "",
            option_c=options[2] if len(options) > 2 else None,
            correct_answer=correct_answer,
            explanation=explanation
        )
    
    @staticmethod
    def _extract_stack_depth(text: str) -> int:
        """テキストからスタック深さを抽出"""
        match = re.search(r'スタック(\d+)BB', text)
        return int(match.group(1)) if match else 100
    
    @staticmethod
    def _extract_num_players(text: str) -> int:
        """テキストからテーブル人数を抽出"""
        match = re.search(r'(\d+)人テーブル', text)
        return int(match.group(1)) if match else 9
    
    @staticmethod
    def _extract_position(text: str) -> str:
        """テキストからポジションを抽出"""
        positions = ['UTG', 'MP', 'CO', 'BTN', 'SB', 'BB']
        for pos in positions:
            if f'あなたは{pos}' in text:
                return pos
        return "BTN"
    
    @staticmethod
    def _extract_options(content: str) -> List[str]:
        """選択肢を抽出"""
        options = []
        matches = re.findall(r'([①②③])\s*(.+?)(?=\n[①②③]|\n解答:)', content, re.DOTALL)
        
        for symbol, option_text in matches:
            option_text = option_text.strip()
            # 改行を削除
            option_text = ' '.join(option_text.split())
            options.append(option_text)
        
        return options
    
    @staticmethod
    def _symbol_to_option_id(symbol: str) -> str:
        """記号をオプションIDに変換"""
        mapping = {'①': 'A', '②': 'B', '③': 'C'}
        return mapping.get(symbol, 'A')
    
    @staticmethod
    def _infer_category(content: str) -> str:
        """コンテンツからカテゴリを推定"""
        if '3ベット' in content:
            return '3ベット/4ベットの応酬'
        elif 'ハイローラー' in content:
            return 'ハイローラー'
        elif 'スクイーズ' in content:
            return 'スクイーズ戦略'
        else:
            return 'プリフロップ戦略'


class CSVExporter:
    """クイズデータをCSV形式でエクスポート"""
    
    @staticmethod
    def export(quizzes: List[QuizData], output_path: str) -> None:
        """
        Args:
            quizzes: クイズデータのリスト
            output_path: 出力ファイルパス
        """
        if not quizzes:
            print("エクスポートするクイズデータがありません", file=sys.stderr)
            return
        
        fieldnames = [
            'quiz_id', 'title', 'category', 'stack_depth', 'num_players',
            'hero_position', 'situation_text', 'hero_hand', 'option_a',
            'option_b', 'option_c', 'correct_answer', 'explanation'
        ]
        
        with open(output_path, 'w', newline='', encoding='utf-8') as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            
            for quiz in quizzes:
                writer.writerow(asdict(quiz))
        
        print(f"✓ CSVファイルを作成しました: {output_path}")
        print(f"  エクスポート件数: {len(quizzes)}")


class JSONExporter:
    """クイズデータをJSON形式でエクスポート"""
    
    @staticmethod
    def export(quizzes: List[QuizData], output_path: str) -> None:
        """
        Args:
            quizzes: クイズデータのリスト
            output_path: 出力ファイルパス
        """
        if not quizzes:
            print("エクスポートするクイズデータがありません", file=sys.stderr)
            return
        
        # None値を除外したデータを作成
        data = []
        for quiz in quizzes:
            quiz_dict = asdict(quiz)
            # option_cがNoneの場合は削除
            if quiz_dict['option_c'] is None:
                del quiz_dict['option_c']
            data.append(quiz_dict)
        
        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        
        print(f"✓ JSONファイルを作成しました: {output_path}")
        print(f"  エクスポート件数: {len(quizzes)}")


class SupabaseInsertGenerator:
    """Supabase用のINSERT SQLを生成"""
    
    @staticmethod
    def generate_sql(quizzes: List[QuizData], output_path: str) -> None:
        """
        Args:
            quizzes: クイズデータのリスト
            output_path: 出力ファイルパス
        """
        if not quizzes:
            print("生成するクイズデータがありません", file=sys.stderr)
            return
        
        sql_lines = []
        sql_lines.append("-- PokerDrill クイズデータ INSERT SQL")
        sql_lines.append("-- Supabase PostgreSQL用")
        sql_lines.append("-- 使用方法: psql -h your-project.supabase.co -U postgres -d postgres -f this_file.sql")
        sql_lines.append("")
        
        for quiz in quizzes:
            # オプションをJSON形式に変換
            options = []
            if quiz.option_a:
                options.append({"id": 1, "text": quiz.option_a})
            if quiz.option_b:
                options.append({"id": 2, "text": quiz.option_b})
            if quiz.option_c:
                options.append({"id": 3, "text": quiz.option_c})
            
            options_json = json.dumps(options, ensure_ascii=False)
            
            # 正解IDを数値に変換
            correct_id = {'A': 1, 'B': 2, 'C': 3}.get(quiz.correct_answer, 1)
            
            sql = f"""INSERT INTO quizzes (category, stack_depth, num_players, hero_position, situation_text, hero_hand, options, correct_option_id, explanation)
VALUES ('{quiz.category}', {quiz.stack_depth}, {quiz.num_players}, '{quiz.hero_position}', '{quiz.situation_text.replace("'", "''")}', '{quiz.hero_hand}', '{options_json.replace("'", "''")}', {correct_id}, '{quiz.explanation.replace("'", "''")}');"""
            
            sql_lines.append(sql)
            sql_lines.append("")
        
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write('\n'.join(sql_lines))
        
        print(f"✓ Supabase INSERT SQLを生成しました: {output_path}")
        print(f"  生成件数: {len(quizzes)}")


def main():
    """メイン処理"""
    if len(sys.argv) < 3:
        print("使用方法:")
        print("  python3 quiz_data_converter.py input.txt output.csv")
        print("  python3 quiz_data_converter.py input.txt output.json --format json")
        print("  python3 quiz_data_converter.py input.txt output.sql --format sql")
        print("\n例:")
        print("  python3 quiz_data_converter.py quizzes.txt quizzes.csv")
        print("  python3 quiz_data_converter.py quizzes.txt quizzes.json --format json")
        print("  python3 quiz_data_converter.py quizzes.txt quizzes.sql --format sql")
        sys.exit(1)
    
    input_file = sys.argv[1]
    output_file = sys.argv[2]
    
    # --format フラグを処理
    output_format = "csv"
    if len(sys.argv) > 3 and sys.argv[3] == '--format':
        output_format = sys.argv[4] if len(sys.argv) > 4 else "csv"
    
    # 入力ファイルの確認
    if not Path(input_file).exists():
        print(f"エラー: 入力ファイルが見つかりません: {input_file}", file=sys.stderr)
        sys.exit(1)
    
    # テキストを読み込み
    print(f"読み込み中: {input_file}")
    with open(input_file, 'r', encoding='utf-8') as f:
        text = f.read()
    
    # パース
    print("パース中...")
    parser = QuizParser(text)
    quizzes = parser.parse()
    
    if not quizzes:
        print("エラー: クイズデータが抽出できませんでした", file=sys.stderr)
        sys.exit(1)
    
    print(f"✓ {len(quizzes)}件のクイズを抽出しました")
    
    # エクスポート
    if output_format.lower() == 'json':
        JSONExporter.export(quizzes, output_file)
    elif output_format.lower() == 'sql':
        SupabaseInsertGenerator.generate_sql(quizzes, output_file)
    else:  # デフォルトはCSV
        CSVExporter.export(quizzes, output_file)
    
    print(f"\n✓ 処理完了")
    print(f"📝 出力ファイル: {output_file}")


if __name__ == '__main__':
    main()
