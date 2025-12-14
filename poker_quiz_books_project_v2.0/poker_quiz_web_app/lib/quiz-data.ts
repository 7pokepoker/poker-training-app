export type QuizQuestion = {
    id: string;
    situation: string;
    board: string[];
    hand: string[];
    action: string;
    options: {
        id: string;
        label: string;
        isCorrect: boolean;
    }[];
    explanation: string;
};

export const sampleQuizzes: QuizQuestion[] = [
    {
        id: "1",
        situation: "9-max, 100BB, あなたはUTG。",
        hand: ["As", "Ad"],
        board: [],
        action: "あなたの最適なアクションは？",
        options: [
            { id: "1", label: "レイズ (2.5BB)", isCorrect: true },
            { id: "2", label: "コール", isCorrect: false },
            { id: "3", label: "フォールド", isCorrect: false },
        ],
        explanation: "A♠A♦はポーカーで最強のスターティングハンドです。UTGのような早いポジションからでも、ポットを大きくしてバリューを最大化するためにレイズでオープンすることが非常に重要です。2.5BBのレイズは標準的なオープンサイズです。コール（リンプイン）は、相手に安くフロップを見せることになり、ポットを大きくしにくくなるため、一般的に推奨されません。"
    },
    {
        id: "2",
        situation: "9-max, 100BB, あなたはUTG。",
        hand: ["7s", "2d"],
        board: [],
        action: "あなたの最適なアクションは？",
        options: [
            { id: "1", label: "レイズ (2.5BB)", isCorrect: false },
            { id: "2", label: "コール", isCorrect: false },
            { id: "3", label: "フォールド", isCorrect: true },
        ],
        explanation: "7♠2♦はポーカーで最も弱いスターティングハンドの一つです。UTGのような早いポジションからは、非常にタイトなレンジでプレイすることが不可欠です。このような弱いハンドでポットに参加することは、長期的に見て大きな損失に繋がります。フォールドが唯一の正しいアクションです。"
    },
    {
        id: "3",
        situation: "9-max, 100BB, あなたはUTG。",
        hand: ["Ah", "Kc"],
        board: [],
        action: "あなたの最適なアクションは？",
        options: [
            { id: "1", label: "レイズ (2.5BB)", isCorrect: true },
            { id: "2", label: "コール", isCorrect: false },
            { id: "3", label: "フォールド", isCorrect: false },
        ],
        explanation: "AKoは非常に強力なスターティングハンドであり、UTGからレイズで参加する代表的なハンドです。相手の3betに対して4betを返すこともでき、フロップでAやKがヒットすれば非常に強い役になります。GTO戦略において、UTGのオープンレンジに必ず含まれるハンドです。"
    },
    {
        id: "26",
        situation: "9-max, 100BB, あなたはUTGでAKoで2.5BBにレイズ。COのプレイヤーが9BBに3betしてきた。",
        hand: ["Ad", "Kh"],
        board: [],
        action: "あなたの最適なアクションは？",
        options: [
            { id: "1", label: "4bet (23BB)", isCorrect: true },
            { id: "2", label: "コール", isCorrect: false },
            { id: "3", label: "フォールド", isCorrect: false },
        ],
        explanation: "AKoはプレミアムハンドであり、相手の3betに対してフォールドする選択肢はありえません。問題は4betかコールかですが、UTGからのレイズに対するCOからの3betは、通常かなり強いレンジ（QQ+, AK）が想定されます。AKoは相手のその強いレンジに対して互角以上に戦え、相手のレンジに含まれるAQやAJsといったハンドをブロックしているため、4betで価値を引き出すのが最適です。"
    },
    {
        id: "27",
        situation: "9-max, 100BB, あなたはMPでTTで2.5BBにレイズ。BTNの非常にタイトなプレイヤーが9BBに3betしてきた。",
        hand: ["Ts", "Td"],
        board: [],
        action: "あなたの最適なアクションは？",
        options: [
            { id: "1", label: "4bet (23BB)", isCorrect: false },
            { id: "2", label: "コール", isCorrect: false },
            { id: "3", label: "フォールド", isCorrect: true },
        ],
        explanation: "これは非常に難しい判断ですが、相手が「非常にタイトなプレイヤー」であることが鍵です。タイトなプレイヤーがBTNから3betしてくる場合、そのレンジはJJ+, AKといった、TTが苦手とするハンドに極端に偏っていると考えられます。このような状況でコールしても、フロップでTが落ちない限り、オーバーペアに苦しめられる展開が目に見えています。"
    }
];
