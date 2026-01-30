const MOCK_DATA = {
    stocks: [
        { code: "005930", name: "삼성전자", price: 72500, change: 500, rate: 0.69 },
        { code: "000660", name: "SK하이닉스", price: 115000, change: -1200, rate: -1.03 },
        { code: "035420", name: "NAVER", price: 210000, change: 3000, rate: 1.45 },
        { code: "035720", name: "카카오", price: 48500, change: -200, rate: -0.41 },
        { code: "005380", name: "현대차", price: 189000, change: 1500, rate: 0.82 },
        { code: "000270", name: "기아", price: 82100, change: 900, rate: 1.11 },
        { code: "005490", name: "POSCO홀딩스", price: 435000, change: -5000, rate: -1.14 },
        { code: "051910", name: "LG화학", price: 680000, change: 2000, rate: 0.29 },
        { code: "006400", name: "삼성SDI", price: 450000, change: -1500, rate: -0.33 },
        { code: "068270", name: "셀트리온", price: 152000, change: 800, rate: 0.53 }
    ],
    
    issues: [
        { title: "[단독] 반도체 업황 회복 신호... 수출 데이터 긍정적", source: "경제일보" },
        { title: "미 연전 금리 동결 시사, 시장 환호", source: "글로벌뉴스" },
        { title: "전기차 배터리 시장, 중국 견제 심화되나", source: "IT타임즈" },
        { title: "AI 반도체 수요 폭발, 관련주 들썩", source: "증권데일리" },
        { title: "외국인 투자자, 코스피 3거래일 연속 순매수", source: "마켓워치" }
    ],

    themes: ["반도체", "2차전지", "AI챗봇", "자동차", "바이오", "메타버스", "로봇"]
};

// Helper to get random specific issues for a stock
function getStockIssues(stockName) {
    const templates = [
        `${stockName}, 3분기 실적 전망치 상회 예상`,
        `외국인, ${stockName} 집중 매수 이유는?`,
        `${stockName} 신제품 출시 임박, 기대감 고조`,
        `[특징주] ${stockName}, 장초반 강세... 52주 신고가 경신하나`,
        `${stockName} 관련 밸류체인 주목해야`,
        `${stockName}, 글로벌 파트너십 체결 소식`
    ];
    // Return random 3-4 items
    return templates.sort(() => 0.5 - Math.random()).slice(0, 4);
}
