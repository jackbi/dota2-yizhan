/**
 * 斗鱼宝可梦碰碰车 S1（CDEC）限时专题的站内完整数据。
 *
 * 本文件由 `scripts/buildCdecGuideData.ts` 从
 * `scripts/fixtures/cdec-snapshot-2026-12-31.json` 生成，不要直接手改。
 */

export type CdecRoleKey = 'senior' | 'mid' | 'student';
export type CdecScheduleStatus = 'done' | 'today' | 'upcoming';
export type CdecMatchStatus = 'finished' | 'live' | 'pending';

export interface CdecSource {
	name: string;
	kind: string;
	note: string;
}

export interface CdecPlayerHero {
	heroId: number;
	name: string;
	games: number;
	wins: number;
	rate: number;
}

export interface CdecPlayer {
	id: string;
	rank: number;
	name: string;
	role: CdecRoleKey;
	score: number;
	games: number;
	wins: number;
	losses: number;
	draws: number;
	winRate: number;
	eligible: boolean;
	status: string;
	recent: string[];
	recentText: string;
	today: { games: number; wins: number; losses: number; draws: number };
	delta: number;
	rankPrev: number | null;
	rankDelta: number;
	streamRoom: string;
	live: boolean;
	heat: number;
	anchorRank: number | null;
	ob: boolean;
	douyu: string;
	avatar: string;
	avatarKey: string;
	topHeroes: CdecPlayerHero[];
}

export interface CdecRoleDefinition {
	key: CdecRoleKey;
	name: string;
	short: string;
	scope: string;
	note: string;
}

export interface CdecRoleLeader extends CdecRoleDefinition {
	player: CdecPlayer;
}

export interface CdecScheduleDay {
	date: string;
	dayIndex: number;
	phase: string;
	phaseLabel: string;
	games: number;
	pending: number;
	status: CdecScheduleStatus;
}

export interface CdecPair {
	mentor: { id: string; name: string; role: CdecRoleKey };
	student: { id: string; name: string; role: CdecRoleKey };
	games: number;
	wins: number;
	rate: number;
}

export interface CdecMatchPlayer {
	id: string;
	name: string;
	role: CdecRoleKey;
	side: number | null;
	heroId: number | null;
	isCaptain: boolean;
	win: number | null;
	delta: number | null;
}

export interface CdecMatch {
	id: number;
	day: string;
	status: CdecMatchStatus;
	stage: string;
	winner: number | null;
	radiantScore: number | null;
	direScore: number | null;
	start: number | null;
	endedAt: number | null;
	durationSec: number | null;
	levelLabel: string;
	slots: number[] | null;
	note: string;
	players: CdecMatchPlayer[];
}

export interface CdecHeroPlayer {
	id: string;
	name: string;
	role: CdecRoleKey;
	games: number;
	wins: number;
	losses: number;
	rate: number;
}

export interface CdecHero {
	heroId: number;
	name: string;
	icon: string;
	games: number;
	wins: number;
	losses: number;
	draws: number;
	rate: number;
	pickPlayers: number;
	rank: number;
	players: CdecHeroPlayer[];
}

export interface CdecFunRow {
	name: string;
	role: CdecRoleKey;
	value: string;
	sub: string;
}

export interface CdecFunBoard {
	key: string;
	title: string;
	note: string;
	rows: CdecFunRow[];
}

export interface CdecMover {
	id: string;
	name: string;
	role: CdecRoleKey;
	delta: number;
	games: number;
	wins: number;
	score: number;
	rank: number;
}

export interface CdecDailyReport {
	date: string;
	phaseLabel: string;
	dayIndex: number;
	hasData: boolean;
	summary: {
		games: number;
		decided: number;
		draws: number;
		kills: number;
		avgDuration: number;
		radiantWins: number;
		direWins: number;
	};
	movers: { up: CdecMover[]; down: CdecMover[] };
	redblack: { red: CdecMover[]; black: CdecMover[] };
	records: { label: string; value: string; sub: string }[];
	topHeroes: { heroId: number; name: string; games: number; wins: number; rate: number }[];
	extrema: {
		maxKills: { id: number; radiant: number; dire: number; total: number } | null;
		maxMargin: { id: number; radiant: number; dire: number; margin: number } | null;
		longest: { id: number; durationSec: number } | null;
		shortest: { id: number; durationSec: number } | null;
	};
}

export interface CdecArchive {
	players: number;
	rooms: number;
	games: number | null;
	pairsTotal: number | null;
	topPlayers: {
		id: string;
		name: string;
		role: CdecRoleKey;
		score: number;
		games: number;
		wins: number;
		rate: number;
		rank: number;
		avatar: string;
		avatarKey: string;
	}[];
}

export const CDEC_GUIDE_META = {
	"snapshotAt": "2026-12-31T16:03:40+08:00",
	"snapshotLabel": "2026-12-31 16:03",
	"dayLabel": "第 3 比赛日",
	"dayIndex": 3,
	"dayTotal": 9,
	"counts": {
		"players": 104,
		"games": 195,
		"todayGames": 27,
		"liveGames": 5
	},
	"aggregate": {
		"todayRecorded": 32,
		"totalPlayerAppearances": 1950,
		"heroAppearances": 1947,
		"heroPickPlayers": 1052,
		"radiantWins": 116,
		"direWins": 79,
		"draws": 0,
		"kills": 10841,
		"avgDuration": 3166
	},
	"sources": [
		{
			"name": "官方赛事页",
			"kind": "官方口径",
			"note": "总榜积分与排名顺序、身份、赛制规则、实时房间与选手状态。"
		},
		{
			"name": "碰碰车档案（独立第三方）",
			"kind": "公开统计",
			"note": "逐场对局、英雄出场与选手档案、每日战报、导师带班与趣味统计；不代表官方。"
		}
	]
} as const;

export const CDEC_RULES = {
	"format": "5V5 队长模式",
	"startDate": "2026-12-29",
	"endDate": "2027-01-06",
	"windowOpen": true,
	"initialScore": 100,
	"winPoint": 2,
	"lossPoint": -1.5,
	"drawPoint": 0,
	"minScore": 0,
	"acceptSeconds": 60,
	"turnSeconds": 60,
	"exemptionsPerDay": 2,
	"cooldownSeconds": 600,
	"waitMinutes": 20,
	"exitMinutes": 3,
	"lineups": [
		{
			"senior": 1,
			"mid": 0,
			"student": 4,
			"captain": "唯一导师"
		},
		{
			"senior": 0,
			"mid": 1,
			"student": 4,
			"captain": "唯一导师"
		},
		{
			"senior": 2,
			"mid": 0,
			"student": 3,
			"captain": "随机一位高级导师"
		},
		{
			"senior": 0,
			"mid": 2,
			"student": 3,
			"captain": "随机一位导师"
		},
		{
			"senior": 1,
			"mid": 1,
			"student": 3,
			"captain": "高级导师"
		}
	],
	"priority": "balanced",
	"interval": 3,
	"maxDelay": 12,
	"startTime": "10:00:00",
	"endTime": "24:00:00",
	"open": "00:00",
	"close": "00:00"
} as const;

export const CDEC_ROLE_DEFINITIONS = [
	{
		"key": "senior",
		"name": "高级导师",
		"short": "高导",
		"scope": "每队可 1 或 2 名",
		"note": "两名高级导师同队时，随机一位担任队长。"
	},
	{
		"key": "mid",
		"name": "中级导师",
		"short": "中导",
		"scope": "每队可 1 或 2 名",
		"note": "与一名高级导师同队时由高级导师任队长；单独带队时是唯一导师。"
	},
	{
		"key": "student",
		"name": "学员",
		"short": "学员",
		"scope": "每队 3 或 4 名",
		"note": "每队 3–4 人，由双方队长按顺序交替挑选，最后一名自动归队。"
	}
] as const satisfies readonly CdecRoleDefinition[];

export const CDEC_SCHEDULE: readonly CdecScheduleDay[] = [
	{
		"date": "2026-12-29",
		"dayIndex": 1,
		"phase": "formal",
		"phaseLabel": "第 1 比赛日",
		"games": 83,
		"pending": 0,
		"status": "done"
	},
	{
		"date": "2026-12-30",
		"dayIndex": 2,
		"phase": "formal",
		"phaseLabel": "第 2 比赛日",
		"games": 85,
		"pending": 0,
		"status": "done"
	},
	{
		"date": "2026-12-31",
		"dayIndex": 3,
		"phase": "formal",
		"phaseLabel": "第 3 比赛日",
		"games": 27,
		"pending": 5,
		"status": "today"
	},
	{
		"date": "2027-01-01",
		"dayIndex": 4,
		"phase": "formal",
		"phaseLabel": "第 4 比赛日",
		"games": 0,
		"pending": 0,
		"status": "upcoming"
	},
	{
		"date": "2027-01-02",
		"dayIndex": 5,
		"phase": "formal",
		"phaseLabel": "第 5 比赛日",
		"games": 0,
		"pending": 0,
		"status": "upcoming"
	},
	{
		"date": "2027-01-03",
		"dayIndex": 6,
		"phase": "formal",
		"phaseLabel": "第 6 比赛日",
		"games": 0,
		"pending": 0,
		"status": "upcoming"
	},
	{
		"date": "2027-01-04",
		"dayIndex": 7,
		"phase": "formal",
		"phaseLabel": "第 7 比赛日",
		"games": 0,
		"pending": 0,
		"status": "upcoming"
	},
	{
		"date": "2027-01-05",
		"dayIndex": 8,
		"phase": "formal",
		"phaseLabel": "第 8 比赛日",
		"games": 0,
		"pending": 0,
		"status": "upcoming"
	},
	{
		"date": "2027-01-06",
		"dayIndex": 9,
		"phase": "formal",
		"phaseLabel": "第 9 比赛日",
		"games": 0,
		"pending": 0,
		"status": "upcoming"
	}
];

export const CDEC_PLAYERS: readonly CdecPlayer[] = [
	{
		"id": "76561198840251113",
		"rank": 1,
		"name": "狗哥",
		"role": "student",
		"score": 128.5,
		"games": 23,
		"wins": 18,
		"losses": 5,
		"draws": 0,
		"winRate": 78.3,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"W",
			"W",
			"W"
		],
		"recentText": "LWWWW",
		"today": {
			"games": 5,
			"wins": 4,
			"losses": 1,
			"draws": 0
		},
		"delta": 28.5,
		"rankPrev": 1,
		"rankDelta": 0,
		"streamRoom": "312407",
		"live": false,
		"heat": 0,
		"anchorRank": 5,
		"ob": true,
		"douyu": "叁肆叁肆",
		"topHeroes": [
			{
				"heroId": 19,
				"name": "沙王",
				"games": 4,
				"wins": 4,
				"rate": 100
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202002/d5663701004c44a283115a323734e862_middle.jpg",
		"avatarKey": "douyu:312407"
	},
	{
		"id": "76561198371079398",
		"rank": 2,
		"name": "骇客",
		"role": "student",
		"score": 123.5,
		"games": 24,
		"wins": 17,
		"losses": 7,
		"draws": 0,
		"winRate": 70.8,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"W",
			"W",
			"W",
			"W"
		],
		"recentText": "LWWWW",
		"today": {
			"games": 3,
			"wins": 3,
			"losses": 0,
			"draws": 0
		},
		"delta": 23.5,
		"rankPrev": 7,
		"rankDelta": 5,
		"streamRoom": "7314971",
		"live": true,
		"heat": 1493221,
		"anchorRank": 27,
		"ob": true,
		"douyu": "骇客H4cker",
		"topHeroes": [
			{
				"heroId": 125,
				"name": "凯",
				"games": 5,
				"wins": 4,
				"rate": 80
			},
			{
				"heroId": 123,
				"name": "琼英碧灵",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 8,
				"name": "敌法师",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 52,
				"name": "噬魂鬼",
				"games": 2,
				"wins": 2,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202412/6f5340723b354e5a93b8983be0bc3aee_middle.jpg",
		"avatarKey": "douyu:7314971"
	},
	{
		"id": "76561198064657097",
		"rank": 3,
		"name": "tzy",
		"role": "mid",
		"score": 121.5,
		"games": 23,
		"wins": 16,
		"losses": 7,
		"draws": 0,
		"winRate": 69.6,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "WWLWW",
		"today": {
			"games": 4,
			"wins": 3,
			"losses": 1,
			"draws": 0
		},
		"delta": 21.5,
		"rankPrev": 8,
		"rankDelta": 5,
		"streamRoom": "5340978",
		"live": true,
		"heat": 6191,
		"anchorRank": 47,
		"ob": false,
		"douyu": "Tzyyyy丶",
		"topHeroes": [
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 36,
				"name": "兽王",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 75,
				"name": "狼人",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 122,
				"name": "獸",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 27,
				"name": "斯拉达",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201809/b047a23870c791b2e33fbf043cea6510_middle.jpg",
		"avatarKey": "douyu:5340978"
	},
	{
		"id": "76561198050403391",
		"rank": 4,
		"name": "zhou",
		"role": "mid",
		"score": 121,
		"games": 35,
		"wins": 21,
		"losses": 14,
		"draws": 0,
		"winRate": 60,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"L",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "LWLWW",
		"today": {
			"games": 5,
			"wins": 3,
			"losses": 2,
			"draws": 0
		},
		"delta": 21,
		"rankPrev": 6,
		"rankDelta": 2,
		"streamRoom": "88660",
		"live": true,
		"heat": 1486732,
		"anchorRank": 2,
		"ob": true,
		"douyu": "Zhou陈尧",
		"topHeroes": [
			{
				"heroId": 36,
				"name": "兽王",
				"games": 6,
				"wins": 5,
				"rate": 83.3
			},
			{
				"heroId": 71,
				"name": "炼金术士",
				"games": 4,
				"wins": 4,
				"rate": 100
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 18,
				"name": "剃刀",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 15,
				"name": "变体精灵",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201901/91be229aaec14b80a4855225885f8ff6_middle.jpg",
		"avatarKey": "douyu:88660"
	},
	{
		"id": "76561198047850023",
		"rank": 5,
		"name": "小黑",
		"role": "student",
		"score": 120,
		"games": 24,
		"wins": 16,
		"losses": 8,
		"draws": 0,
		"winRate": 66.7,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"W",
			"W",
			"L"
		],
		"recentText": "LLWWL",
		"today": {
			"games": 5,
			"wins": 2,
			"losses": 3,
			"draws": 0
		},
		"delta": 20,
		"rankPrev": 2,
		"rankDelta": -3,
		"streamRoom": "231098",
		"live": true,
		"heat": 1870,
		"anchorRank": 18,
		"ob": true,
		"douyu": "黑の灵梦",
		"topHeroes": [
			{
				"heroId": 36,
				"name": "兽王",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 58,
				"name": "暗夜魔王",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 120,
				"name": "破晓辰星",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201909/b8e1187465254829a4f9840b112a609d_middle.jpg",
		"avatarKey": "douyu:231098"
	},
	{
		"id": "76561198194150946",
		"rank": 6,
		"name": "目黑川",
		"role": "student",
		"score": 119,
		"games": 13,
		"wins": 11,
		"losses": 2,
		"draws": 0,
		"winRate": 84.6,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"L",
			"W"
		],
		"recentText": "WWWLW",
		"today": {
			"games": 2,
			"wins": 1,
			"losses": 1,
			"draws": 0
		},
		"delta": 19,
		"rankPrev": 5,
		"rankDelta": -1,
		"streamRoom": "8436373",
		"live": true,
		"heat": 755043,
		"anchorRank": 91,
		"ob": false,
		"douyu": "目黑川i",
		"topHeroes": [
			{
				"heroId": 29,
				"name": "巫医",
				"games": 6,
				"wins": 5,
				"rate": 83.3
			},
			{
				"heroId": 67,
				"name": "远古冰魄",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202610/6a6350ffdf484d09a0d92c4c5fbe9b53_middle.jpg",
		"avatarKey": "douyu:8436373"
	},
	{
		"id": "76561198069219170",
		"rank": 7,
		"name": "留恋",
		"role": "student",
		"score": 117.5,
		"games": 28,
		"wins": 17,
		"losses": 11,
		"draws": 0,
		"winRate": 60.7,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "WLLLW",
		"today": {
			"games": 4,
			"wins": 1,
			"losses": 3,
			"draws": 0
		},
		"delta": 17.5,
		"rankPrev": 3,
		"rankDelta": -4,
		"streamRoom": "10476872",
		"live": true,
		"heat": 303362,
		"anchorRank": 21,
		"ob": true,
		"douyu": "LiuLianQVQ",
		"topHeroes": [
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 5,
				"wins": 4,
				"rate": 80
			},
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 3,
				"name": "莱恩",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202309/e32315faa18246f8aff19137b5598a78_middle.jpg",
		"avatarKey": "douyu:10476872"
	},
	{
		"id": "76561198100837535",
		"rank": 8,
		"name": "林仔",
		"role": "mid",
		"score": 116.5,
		"games": 31,
		"wins": 18,
		"losses": 13,
		"draws": 0,
		"winRate": 58.1,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "WWLWW",
		"today": {
			"games": 5,
			"wins": 4,
			"losses": 1,
			"draws": 0
		},
		"delta": 16.5,
		"rankPrev": 22,
		"rankDelta": 14,
		"streamRoom": "500269",
		"live": true,
		"heat": 914874,
		"anchorRank": 73,
		"ob": false,
		"douyu": "ok林仔",
		"topHeroes": [
			{
				"heroId": 21,
				"name": "小小",
				"games": 5,
				"wins": 4,
				"rate": 80
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 7,
				"name": "斯温",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 8,
				"name": "敌法师",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 61,
				"name": "编织者",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201905/57b8518c9bba42acb8b425f8fc41de83_middle.jpg",
		"avatarKey": "douyu:500269"
	},
	{
		"id": "76561198072367112",
		"rank": 9,
		"name": "塔莉娅",
		"role": "student",
		"score": 116.5,
		"games": 24,
		"wins": 15,
		"losses": 9,
		"draws": 0,
		"winRate": 62.5,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"L",
			"W",
			"L"
		],
		"recentText": "WLLWL",
		"today": {
			"games": 2,
			"wins": 1,
			"losses": 1,
			"draws": 0
		},
		"delta": 16.5,
		"rankPrev": 9,
		"rankDelta": 0,
		"streamRoom": "6770423",
		"live": true,
		"heat": 916689,
		"anchorRank": 56,
		"ob": false,
		"douyu": "塔莉娅QAQ",
		"topHeroes": [
			{
				"heroId": 109,
				"name": "寒冬飞龙",
				"games": 4,
				"wins": 4,
				"rate": 100
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 52,
				"name": "噬魂鬼",
				"games": 2,
				"wins": 2,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202009/f5a4f4c3ffea43df81737f11ea994c1f_middle.jpg",
		"avatarKey": "douyu:6770423"
	},
	{
		"id": "76561198141930916",
		"rank": 10,
		"name": "icon",
		"role": "student",
		"score": 116,
		"games": 29,
		"wins": 17,
		"losses": 12,
		"draws": 0,
		"winRate": 58.6,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"W",
			"L",
			"W"
		],
		"recentText": "WLWLW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 16,
		"rankPrev": 14,
		"rankDelta": 4,
		"streamRoom": "8682569",
		"live": true,
		"heat": 2252536,
		"anchorRank": 16,
		"ob": true,
		"douyu": "冷少icon",
		"topHeroes": [
			{
				"heroId": 72,
				"name": "祈求者",
				"games": 5,
				"wins": 2,
				"rate": 40
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 20,
				"name": "风暴之灵",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 95,
				"name": "马格纳斯",
				"games": 2,
				"wins": 2,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202512/612d89de1b7447fb811ff58985231f55_middle.jpg",
		"avatarKey": "douyu:8682569"
	},
	{
		"id": "76561198047050252",
		"rank": 11,
		"name": "老陈",
		"role": "student",
		"score": 115.5,
		"games": 20,
		"wins": 13,
		"losses": 7,
		"draws": 0,
		"winRate": 65,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"W",
			"L",
			"W"
		],
		"recentText": "LWWLW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 15.5,
		"rankPrev": 15,
		"rankDelta": 4,
		"streamRoom": "74960",
		"live": true,
		"heat": 1520357,
		"anchorRank": 3,
		"ob": true,
		"douyu": "叫我老陈就好了",
		"topHeroes": [
			{
				"heroId": 30,
				"name": "力丸",
				"games": 6,
				"wins": 6,
				"rate": 100
			},
			{
				"heroId": 116,
				"name": "玛尔斯",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 55,
				"name": "全能骑士",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 18,
				"name": "剃刀",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201709/30/10/fd53f8d5fad766e5c01a84f79be2aeff_middle.jpg",
		"avatarKey": "douyu:74960"
	},
	{
		"id": "76561198090224486",
		"rank": 12,
		"name": "xxs",
		"role": "senior",
		"score": 115.5,
		"games": 13,
		"wins": 10,
		"losses": 3,
		"draws": 0,
		"winRate": 76.9,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"L",
			"L"
		],
		"recentText": "WWWLL",
		"today": {
			"games": 2,
			"wins": 0,
			"losses": 2,
			"draws": 0
		},
		"delta": 15.5,
		"rankPrev": 4,
		"rankDelta": -8,
		"streamRoom": "12902536",
		"live": true,
		"heat": 895015,
		"anchorRank": 48,
		"ob": false,
		"douyu": "Xxsxxs-",
		"topHeroes": [
			{
				"heroId": 19,
				"name": "沙王",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 71,
				"name": "炼金术士",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 122,
				"name": "獸",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 116,
				"name": "玛尔斯",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 53,
				"name": "黑暗贤者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 63,
				"name": "蝙蝠骑士",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202010/cb9c9ea4648d42e0a0d07f87e6a335a0_middle.jpg",
		"avatarKey": "douyu:12902536"
	},
	{
		"id": "76561199275773948",
		"rank": 13,
		"name": "煊宝",
		"role": "student",
		"score": 115,
		"games": 25,
		"wins": 15,
		"losses": 10,
		"draws": 0,
		"winRate": 60,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"L",
			"L",
			"W",
			"W",
			"W"
		],
		"recentText": "LLWWW",
		"today": {
			"games": 4,
			"wins": 3,
			"losses": 1,
			"draws": 0
		},
		"delta": 15,
		"rankPrev": 19,
		"rankDelta": 6,
		"streamRoom": "7828414",
		"live": true,
		"heat": 266082,
		"anchorRank": 83,
		"ob": false,
		"douyu": "煊宝丶",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 9,
				"wins": 6,
				"rate": 66.7
			},
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 67,
				"name": "远古冰魄",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 82,
				"name": "食人魔魔法师",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 3,
				"name": "莱恩",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202309/f7abb9fd3e3740f0a8d5df27e9ba4488_middle.jpg",
		"avatarKey": "douyu:7828414"
	},
	{
		"id": "76561198127292989",
		"rank": 14,
		"name": "汐湲是小考拉",
		"role": "student",
		"score": 114.5,
		"games": 9,
		"wins": 8,
		"losses": 1,
		"draws": 0,
		"winRate": 88.9,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"W",
			"W"
		],
		"recentText": "WWWWW",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 14.5,
		"rankPrev": 13,
		"rankDelta": -1,
		"streamRoom": "4442765",
		"live": true,
		"heat": 275903,
		"anchorRank": 78,
		"ob": false,
		"douyu": "汐湲是小考拉",
		"topHeroes": [
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 84,
				"name": "拉比克",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 77,
				"name": "暗影恶魔",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202006/d96015329e95424c9bc5e81c12e0ffbc_middle.jpg",
		"avatarKey": "douyu:4442765"
	},
	{
		"id": "76561198204102075",
		"rank": 15,
		"name": "哈力栗",
		"role": "student",
		"score": 114.5,
		"games": 9,
		"wins": 8,
		"losses": 1,
		"draws": 0,
		"winRate": 88.9,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"W",
			"W",
			"W",
			"L"
		],
		"recentText": "WWWWL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 14.5,
		"rankPrev": 12,
		"rankDelta": -3,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 54,
		"ob": false,
		"douyu": "哈力栗",
		"topHeroes": [
			{
				"heroId": 95,
				"name": "马格纳斯",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 96,
				"name": "伐木机",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 2,
				"name": "斧王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 68,
				"name": "熊战士",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/b8b2c65171354b062568d38374277c63d7f343ce_full.jpg",
		"avatarKey": "steam:76561198204102075"
	},
	{
		"id": "76561198096592850",
		"rank": 16,
		"name": "就是锐Ray",
		"role": "student",
		"score": 114,
		"games": 28,
		"wins": 16,
		"losses": 12,
		"draws": 0,
		"winRate": 57.1,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "WLLLW",
		"today": {
			"games": 5,
			"wins": 2,
			"losses": 3,
			"draws": 0
		},
		"delta": 14,
		"rankPrev": 11,
		"rankDelta": -5,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 68,
		"ob": false,
		"douyu": "就是锐Ray",
		"topHeroes": [
			{
				"heroId": 54,
				"name": "克林克兹",
				"games": 7,
				"wins": 5,
				"rate": 71.4
			},
			{
				"heroId": 60,
				"name": "赏金猎人",
				"games": 7,
				"wins": 3,
				"rate": 42.9
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 5,
				"wins": 2,
				"rate": 40
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 55,
				"name": "全能骑士",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/14b45055960192da502e69d0210b4afa93398da2_full.jpg",
		"avatarKey": "steam:76561198096592850"
	},
	{
		"id": "76561198156759581",
		"rank": 17,
		"name": "AQ",
		"role": "senior",
		"score": 114,
		"games": 21,
		"wins": 13,
		"losses": 8,
		"draws": 0,
		"winRate": 61.9,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"W",
			"L"
		],
		"recentText": "WWWWL",
		"today": {
			"games": 4,
			"wins": 3,
			"losses": 1,
			"draws": 0
		},
		"delta": 14,
		"rankPrev": 26,
		"rankDelta": 9,
		"streamRoom": "7718843",
		"live": true,
		"heat": 1024874,
		"anchorRank": 31,
		"ob": false,
		"douyu": "阳光男孩Aq",
		"topHeroes": [
			{
				"heroId": 21,
				"name": "小小",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 24,
				"name": "昆卡",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 8,
				"name": "敌法师",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 20,
				"name": "风暴之灵",
				"games": 2,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202008/c702ebaa1c4145d386798365c1a353dd_middle.jpg",
		"avatarKey": "douyu:7718843"
	},
	{
		"id": "76561198042593402",
		"rank": 18,
		"name": "faith",
		"role": "mid",
		"score": 114,
		"games": 21,
		"wins": 13,
		"losses": 8,
		"draws": 0,
		"winRate": 61.9,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"L",
			"L",
			"W",
			"L",
			"L"
		],
		"recentText": "LLWLL",
		"today": {
			"games": 6,
			"wins": 2,
			"losses": 4,
			"draws": 0
		},
		"delta": 14,
		"rankPrev": 10,
		"rankDelta": -8,
		"streamRoom": "331437",
		"live": true,
		"heat": 358224,
		"anchorRank": 8,
		"ob": true,
		"douyu": "Faith86",
		"topHeroes": [
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 27,
				"name": "斯拉达",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 45,
				"name": "冥界亚龙",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202104/8ccea5eb153d458a9d79a954598dbf6e_middle.jpg",
		"avatarKey": "douyu:331437"
	},
	{
		"id": "76561199029542255",
		"rank": 19,
		"name": "一只蘇l",
		"role": "student",
		"score": 113,
		"games": 17,
		"wins": 11,
		"losses": 6,
		"draws": 0,
		"winRate": 64.7,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"L",
			"W",
			"W",
			"L"
		],
		"recentText": "LLWWL",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 13,
		"rankPrev": 20,
		"rankDelta": 1,
		"streamRoom": "895712",
		"live": true,
		"heat": 618197,
		"anchorRank": 50,
		"ob": false,
		"douyu": "一只蘇l",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 77,
				"name": "暗影恶魔",
				"games": 4,
				"wins": 4,
				"rate": 100
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202010/30fe8051c56942468c98a0a46cf62f51_middle.jpg",
		"avatarKey": "douyu:895712"
	},
	{
		"id": "76561198090681764",
		"rank": 20,
		"name": "霸气",
		"role": "senior",
		"score": 113,
		"games": 10,
		"wins": 8,
		"losses": 2,
		"draws": 0,
		"winRate": 80,
		"eligible": true,
		"status": "匹配中",
		"recent": [
			"W",
			"L",
			"L",
			"W",
			"W"
		],
		"recentText": "WLLWW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 13,
		"rankPrev": 21,
		"rankDelta": 1,
		"streamRoom": "73965",
		"live": true,
		"heat": 595104,
		"anchorRank": 100,
		"ob": false,
		"douyu": "霸气虚幻哥1991",
		"topHeroes": [
			{
				"heroId": 5,
				"name": "风行者",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 39,
				"name": "虚空假面",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar/002/15/83/38_avatar_middle.jpg",
		"avatarKey": "douyu:73965"
	},
	{
		"id": "76561198086791602",
		"rank": 21,
		"name": "三酒OuO",
		"role": "student",
		"score": 112.5,
		"games": 15,
		"wins": 10,
		"losses": 5,
		"draws": 0,
		"winRate": 66.7,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"W",
			"W"
		],
		"recentText": "WWWWW",
		"today": {
			"games": 4,
			"wins": 4,
			"losses": 0,
			"draws": 0
		},
		"delta": 12.5,
		"rankPrev": 42,
		"rankDelta": 21,
		"streamRoom": "2421040",
		"live": true,
		"heat": 1560826,
		"anchorRank": 51,
		"ob": false,
		"douyu": "三酒OuO",
		"topHeroes": [
			{
				"heroId": 116,
				"name": "玛尔斯",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 39,
				"name": "虚空假面",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 27,
				"name": "斯拉达",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 40,
				"name": "冥魂大帝",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 42,
				"name": "幻影刺客",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 55,
				"name": "全能骑士",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201903/ce5ff2c976814872ad386e34f8baf8b5_middle.jpg",
		"avatarKey": "douyu:2421040"
	},
	{
		"id": "76561198821306102",
		"rank": 22,
		"name": "小胡",
		"role": "student",
		"score": 112,
		"games": 27,
		"wins": 15,
		"losses": 12,
		"draws": 0,
		"winRate": 55.6,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"W",
			"W",
			"W",
			"L"
		],
		"recentText": "LWWWL",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 12,
		"rankPrev": 25,
		"rankDelta": 3,
		"streamRoom": "10390845",
		"live": true,
		"heat": 282562,
		"anchorRank": 19,
		"ob": true,
		"douyu": "南极普通居民小胡",
		"topHeroes": [
			{
				"heroId": 21,
				"name": "小小",
				"games": 6,
				"wins": 4,
				"rate": 66.7
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 24,
				"name": "昆卡",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202203/c0a7428c74994005a643d3c4af3a04e3_middle.jpg",
		"avatarKey": "douyu:10390845"
	},
	{
		"id": "76561198253437064",
		"rank": 23,
		"name": "StopSlander",
		"role": "student",
		"score": 111.5,
		"games": 25,
		"wins": 14,
		"losses": 11,
		"draws": 0,
		"winRate": 56,
		"eligible": true,
		"status": "匹配中",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"L"
		],
		"recentText": "WWLWL",
		"today": {
			"games": 5,
			"wins": 3,
			"losses": 2,
			"draws": 0
		},
		"delta": 11.5,
		"rankPrev": 28,
		"rankDelta": 5,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 36,
		"ob": false,
		"douyu": "StopSlander",
		"topHeroes": [
			{
				"heroId": 21,
				"name": "小小",
				"games": 6,
				"wins": 3,
				"rate": 50
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 63,
				"name": "蝙蝠骑士",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/781c040cb462c3a6cefeb7e843a0de13130a56da_full.jpg",
		"avatarKey": "steam:76561198253437064"
	},
	{
		"id": "76561198162483696",
		"rank": 24,
		"name": "emo",
		"role": "senior",
		"score": 111,
		"games": 16,
		"wins": 10,
		"losses": 6,
		"draws": 0,
		"winRate": 62.5,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"L"
		],
		"recentText": "WWLWL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 11,
		"rankPrev": 18,
		"rankDelta": -6,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 42,
		"ob": false,
		"douyu": "emo",
		"topHeroes": [
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 80,
				"name": "米波",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 20,
				"name": "风暴之灵",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 91,
				"name": "斯拉克",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/dcb43fff92bba2a8a78bf1049dfd3a96329ae95f_full.jpg",
		"avatarKey": "steam:76561198162483696"
	},
	{
		"id": "76561198061960890",
		"rank": 25,
		"name": "fy",
		"role": "senior",
		"score": 111,
		"games": 16,
		"wins": 10,
		"losses": 6,
		"draws": 0,
		"winRate": 62.5,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "LWLWW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 11,
		"rankPrev": 29,
		"rankDelta": 4,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 44,
		"ob": false,
		"douyu": "fy",
		"topHeroes": [
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 4,
				"wins": 4,
				"rate": 100
			},
			{
				"heroId": 116,
				"name": "玛尔斯",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 39,
				"name": "虚空假面",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/2eacf9574ddbfde8381b6f3cf8a59c1cf379a056_full.jpg",
		"avatarKey": "steam:76561198061960890"
	},
	{
		"id": "76561198084944205",
		"rank": 26,
		"name": "just",
		"role": "senior",
		"score": 111,
		"games": 16,
		"wins": 10,
		"losses": 6,
		"draws": 0,
		"winRate": 62.5,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "WWLWW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 11,
		"rankPrev": 30,
		"rankDelta": 4,
		"streamRoom": "105190",
		"live": true,
		"heat": 3043,
		"anchorRank": 29,
		"ob": true,
		"douyu": "Just何志鹏",
		"topHeroes": [
			{
				"heroId": 19,
				"name": "沙王",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 20,
				"name": "风暴之灵",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 71,
				"name": "炼金术士",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 39,
				"name": "虚空假面",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 50,
				"name": "拉席克",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202110/794fa929f8a84701be2f9ad002fb6592_middle.jpg",
		"avatarKey": "douyu:105190"
	},
	{
		"id": "76561198096434531",
		"rank": 27,
		"name": "杰出",
		"role": "student",
		"score": 111,
		"games": 16,
		"wins": 10,
		"losses": 6,
		"draws": 0,
		"winRate": 62.5,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"W",
			"W",
			"L"
		],
		"recentText": "LLWWL",
		"today": {
			"games": 1,
			"wins": 0,
			"losses": 1,
			"draws": 0
		},
		"delta": 11,
		"rankPrev": 16,
		"rankDelta": -11,
		"streamRoom": "3258",
		"live": true,
		"heat": 555264,
		"anchorRank": 15,
		"ob": true,
		"douyu": "杰出哥",
		"topHeroes": [
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 6,
				"wins": 5,
				"rate": 83.3
			},
			{
				"heroId": 120,
				"name": "破晓辰星",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 45,
				"name": "冥界亚龙",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 97,
				"name": "钢背兽",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 111,
				"name": "孽主",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar/000/11/24/74_avatar_middle.jpg",
		"avatarKey": "douyu:3258"
	},
	{
		"id": "76561198048774243",
		"rank": 28,
		"name": "hao",
		"role": "mid",
		"score": 110.5,
		"games": 21,
		"wins": 12,
		"losses": 9,
		"draws": 0,
		"winRate": 57.1,
		"eligible": true,
		"status": "匹配中",
		"recent": [
			"W",
			"L",
			"L",
			"W",
			"W"
		],
		"recentText": "WLLWW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 10.5,
		"rankPrev": 31,
		"rankDelta": 3,
		"streamRoom": "8445951",
		"live": true,
		"heat": 757840,
		"anchorRank": 6,
		"ob": true,
		"douyu": "sakira丶hao",
		"topHeroes": [
			{
				"heroId": 52,
				"name": "噬魂鬼",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 39,
				"name": "虚空假面",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 74,
				"name": "殁境神蚀者",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202003/270d81b697cf453e8026bba0a0116f65_middle.jpg",
		"avatarKey": "douyu:8445951"
	},
	{
		"id": "76561198067128891",
		"rank": 29,
		"name": "maybe",
		"role": "senior",
		"score": 110,
		"games": 19,
		"wins": 11,
		"losses": 8,
		"draws": 0,
		"winRate": 57.9,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"W",
			"L",
			"W",
			"W",
			"L"
		],
		"recentText": "WLWWL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 10,
		"rankPrev": 23,
		"rankDelta": -6,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 46,
		"ob": false,
		"douyu": "maybe",
		"topHeroes": [
			{
				"heroId": 21,
				"name": "小小",
				"games": 4,
				"wins": 4,
				"rate": 100
			},
			{
				"heroId": 63,
				"name": "蝙蝠骑士",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 6,
				"name": "帕克",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/593d58bc3278bc3076bf89112210b803d6d78aae_full.jpg",
		"avatarKey": "steam:76561198067128891"
	},
	{
		"id": "76561198116340418",
		"rank": 30,
		"name": "弥海砂c",
		"role": "student",
		"score": 110,
		"games": 12,
		"wins": 8,
		"losses": 4,
		"draws": 0,
		"winRate": 66.7,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"L",
			"W",
			"L",
			"W"
		],
		"recentText": "WLWLW",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 10,
		"rankPrev": 24,
		"rankDelta": -6,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 70,
		"ob": false,
		"douyu": "弥海砂c",
		"topHeroes": [
			{
				"heroId": 29,
				"name": "巫医",
				"games": 8,
				"wins": 6,
				"rate": 75
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://avatars.steamstatic.com/2a0439356139e9021a6dd8d54d8b4527c923d541_full.jpg",
		"avatarKey": "steam:76561198116340418"
	},
	{
		"id": "76561198987356401",
		"rank": 31,
		"name": "果小果是个弟弟",
		"role": "student",
		"score": 109.5,
		"games": 31,
		"wins": 16,
		"losses": 15,
		"draws": 0,
		"winRate": 51.6,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"W",
			"W",
			"L",
			"L",
			"L"
		],
		"recentText": "WWLLL",
		"today": {
			"games": 4,
			"wins": 1,
			"losses": 3,
			"draws": 0
		},
		"delta": 9.5,
		"rankPrev": 17,
		"rankDelta": -14,
		"streamRoom": "6558897",
		"live": true,
		"heat": 2237703,
		"anchorRank": 75,
		"ob": false,
		"douyu": "果小果是个弟弟",
		"topHeroes": [
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 7,
				"wins": 3,
				"rate": 42.9
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 6,
				"wins": 3,
				"rate": 50
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 85,
				"name": "干扰者",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 111,
				"name": "孽主",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201903/c333fd4724f04ba38b4c410f2239f9d7_middle.jpg",
		"avatarKey": "douyu:6558897"
	},
	{
		"id": "76561198814345769",
		"rank": 32,
		"name": "小菡菡",
		"role": "student",
		"score": 109,
		"games": 22,
		"wins": 12,
		"losses": 10,
		"draws": 0,
		"winRate": 54.5,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"L",
			"W",
			"L",
			"W"
		],
		"recentText": "WLWLW",
		"today": {
			"games": 4,
			"wins": 2,
			"losses": 2,
			"draws": 0
		},
		"delta": 9,
		"rankPrev": 32,
		"rankDelta": 0,
		"streamRoom": "801429",
		"live": true,
		"heat": 631280,
		"anchorRank": 63,
		"ob": false,
		"douyu": "野蛮女友菡菡",
		"topHeroes": [
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 8,
				"wins": 6,
				"rate": 75
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 67,
				"name": "远古冰魄",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 107,
				"name": "神谕者",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202612/cb780153c358468c8e7f26f479161466_middle.jpg",
		"avatarKey": "douyu:801429"
	},
	{
		"id": "76561198107026482",
		"rank": 33,
		"name": "顾非池",
		"role": "student",
		"score": 108.5,
		"games": 34,
		"wins": 17,
		"losses": 17,
		"draws": 0,
		"winRate": 50,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"L",
			"W",
			"L",
			"L"
		],
		"recentText": "WLWLL",
		"today": {
			"games": 7,
			"wins": 4,
			"losses": 3,
			"draws": 0
		},
		"delta": 8.5,
		"rankPrev": 40,
		"rankDelta": 7,
		"streamRoom": "5315665",
		"live": true,
		"heat": 616056,
		"anchorRank": 25,
		"ob": true,
		"douyu": "顾非池",
		"topHeroes": [
			{
				"heroId": 55,
				"name": "全能骑士",
				"games": 9,
				"wins": 5,
				"rate": 55.6
			},
			{
				"heroId": 76,
				"name": "酒仙",
				"games": 6,
				"wins": 5,
				"rate": 83.3
			},
			{
				"heroId": 97,
				"name": "钢背兽",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 61,
				"name": "编织者",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 2,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202209/ebd492634195461b88515d0e08d65bdc_middle.jpg",
		"avatarKey": "douyu:5315665"
	},
	{
		"id": "76561198327605210",
		"rank": 34,
		"name": "圣暮冬",
		"role": "student",
		"score": 108,
		"games": 25,
		"wins": 13,
		"losses": 12,
		"draws": 0,
		"winRate": 52,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"W",
			"W",
			"L"
		],
		"recentText": "LWWWL",
		"today": {
			"games": 4,
			"wins": 3,
			"losses": 1,
			"draws": 0
		},
		"delta": 8,
		"rankPrev": 51,
		"rankDelta": 17,
		"streamRoom": "12378388",
		"live": true,
		"heat": 396507,
		"anchorRank": 55,
		"ob": false,
		"douyu": "圣暮冬",
		"topHeroes": [
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 84,
				"name": "拉比克",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202412/e71bd950706840dbad92899a81e1401f_middle.jpg",
		"avatarKey": "douyu:12378388"
	},
	{
		"id": "76561199112411869",
		"rank": 35,
		"name": "奥特馒",
		"role": "student",
		"score": 108,
		"games": 18,
		"wins": 10,
		"losses": 8,
		"draws": 0,
		"winRate": 55.6,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"L",
			"L",
			"W",
			"W"
		],
		"recentText": "LLLWW",
		"today": {
			"games": 2,
			"wins": 2,
			"losses": 0,
			"draws": 0
		},
		"delta": 8,
		"rankPrev": 45,
		"rankDelta": 10,
		"streamRoom": "10198618",
		"live": true,
		"heat": 507015,
		"anchorRank": 58,
		"ob": false,
		"douyu": "奥特馒man",
		"topHeroes": [
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 7,
				"wins": 4,
				"rate": 57.1
			},
			{
				"heroId": 61,
				"name": "编织者",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202602/c2a5de3667ed4beea16226eefcd8ebf8_middle.jpg",
		"avatarKey": "douyu:10198618"
	},
	{
		"id": "76561198330156474",
		"rank": 36,
		"name": "陈怀安_Aaa",
		"role": "student",
		"score": 108,
		"games": 18,
		"wins": 10,
		"losses": 8,
		"draws": 0,
		"winRate": 55.6,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"W",
			"W",
			"L"
		],
		"recentText": "WLWWL",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 8,
		"rankPrev": 38,
		"rankDelta": 2,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 99,
		"ob": false,
		"douyu": "陈怀安_Aaa",
		"topHeroes": [
			{
				"heroId": 97,
				"name": "钢背兽",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 34,
				"name": "瘟疫法师",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 93,
				"name": "巨魔战将",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 58,
				"name": "暗夜魔王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 102,
				"name": "军团指挥官",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/3b2225905b822faf6f7e2b1e5f3ae9818644cf2a_full.jpg",
		"avatarKey": "steam:76561198330156474"
	},
	{
		"id": "76561198823411641",
		"rank": 37,
		"name": "蛋糕",
		"role": "student",
		"score": 108,
		"games": 11,
		"wins": 7,
		"losses": 4,
		"draws": 0,
		"winRate": 63.6,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "WWLWW",
		"today": {
			"games": 2,
			"wins": 2,
			"losses": 0,
			"draws": 0
		},
		"delta": 8,
		"rankPrev": 47,
		"rankDelta": 10,
		"streamRoom": "4067868",
		"live": true,
		"heat": 331549,
		"anchorRank": 94,
		"ob": false,
		"douyu": "蛋糕、",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 6,
				"wins": 4,
				"rate": 66.7
			},
			{
				"heroId": 48,
				"name": "戴泽",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 73,
				"name": "沉默术士",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 62,
				"name": "杰奇洛",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202508/b1960a54047d46ea85d592de14cfad06_middle.jpg",
		"avatarKey": "douyu:4067868"
	},
	{
		"id": "76561198184077251",
		"rank": 38,
		"name": "赤小兔",
		"role": "student",
		"score": 108,
		"games": 11,
		"wins": 7,
		"losses": 4,
		"draws": 0,
		"winRate": 63.6,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"W",
			"W"
		],
		"recentText": "WWWWW",
		"today": {
			"games": 3,
			"wins": 3,
			"losses": 0,
			"draws": 0
		},
		"delta": 8,
		"rankPrev": 64,
		"rankDelta": 26,
		"streamRoom": "566837",
		"live": true,
		"heat": 762921,
		"anchorRank": 96,
		"ob": false,
		"douyu": "赤小兔",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 62,
				"name": "杰奇洛",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 3,
				"name": "莱恩",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 82,
				"name": "食人魔魔法师",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 111,
				"name": "孽主",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202302/8a243518a3f34dd98f0036e1759b3852_middle.jpg",
		"avatarKey": "douyu:566837"
	},
	{
		"id": "76561198096627343",
		"rank": 39,
		"name": "天天",
		"role": "student",
		"score": 107.5,
		"games": 9,
		"wins": 6,
		"losses": 3,
		"draws": 0,
		"winRate": 66.7,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "WWLWW",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 7.5,
		"rankPrev": 34,
		"rankDelta": -5,
		"streamRoom": "808195",
		"live": true,
		"heat": 763367,
		"anchorRank": 57,
		"ob": false,
		"douyu": "天天开心丶丶丶丶丶",
		"topHeroes": [
			{
				"heroId": 29,
				"name": "巫医",
				"games": 4,
				"wins": 4,
				"rate": 100
			},
			{
				"heroId": 36,
				"name": "兽王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 85,
				"name": "干扰者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 94,
				"name": "半人马战行者",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 111,
				"name": "孽主",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202403/dd5e53288f8d4aefa57e260c132fbc69_middle.jpg",
		"avatarKey": "douyu:808195"
	},
	{
		"id": "76561198099398638",
		"rank": 40,
		"name": "风咒",
		"role": "student",
		"score": 106,
		"games": 17,
		"wins": 9,
		"losses": 8,
		"draws": 0,
		"winRate": 52.9,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"W",
			"W",
			"W",
			"L"
		],
		"recentText": "LWWWL",
		"today": {
			"games": 4,
			"wins": 3,
			"losses": 1,
			"draws": 0
		},
		"delta": 6,
		"rankPrev": 66,
		"rankDelta": 26,
		"streamRoom": "1661880",
		"live": true,
		"heat": 301099,
		"anchorRank": 102,
		"ob": false,
		"douyu": "风咒",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 8,
				"wins": 6,
				"rate": 75
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 48,
				"name": "戴泽",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 17,
				"name": "帕吉",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 67,
				"name": "远古冰魄",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201909/86d5a2ed0d9740be8d2e24963406bfa8_middle.jpg",
		"avatarKey": "douyu:1661880"
	},
	{
		"id": "76561198055004575",
		"rank": 41,
		"name": "chalice",
		"role": "senior",
		"score": 105.5,
		"games": 22,
		"wins": 11,
		"losses": 11,
		"draws": 0,
		"winRate": 50,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"L",
			"W",
			"L"
		],
		"recentText": "WLLWL",
		"today": {
			"games": 3,
			"wins": 1,
			"losses": 2,
			"draws": 0
		},
		"delta": 5.5,
		"rankPrev": 36,
		"rankDelta": -5,
		"streamRoom": "5135383",
		"live": true,
		"heat": 1271282,
		"anchorRank": 40,
		"ob": false,
		"douyu": "Chalice",
		"topHeroes": [
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 122,
				"name": "獸",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 8,
				"name": "敌法师",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202009/dcc06de08b69485f8e01524293645d3a_middle.jpg",
		"avatarKey": "douyu:5135383"
	},
	{
		"id": "76561198097267276",
		"rank": 42,
		"name": "驴哥",
		"role": "student",
		"score": 105.5,
		"games": 15,
		"wins": 8,
		"losses": 7,
		"draws": 0,
		"winRate": 53.3,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "WWLWW",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 5.5,
		"rankPrev": 39,
		"rankDelta": -3,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 104,
		"ob": false,
		"douyu": "驴哥",
		"topHeroes": [
			{
				"heroId": 52,
				"name": "噬魂鬼",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 34,
				"name": "瘟疫法师",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 40,
				"name": "冥魂大帝",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 46,
				"name": "露娜",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/fa36b3c859897d78d81520fa60f6e178238de725_full.jpg",
		"avatarKey": "steam:76561198097267276"
	},
	{
		"id": "76561198141235160",
		"rank": 43,
		"name": "南枫",
		"role": "student",
		"score": 105.5,
		"games": 15,
		"wins": 8,
		"losses": 7,
		"draws": 0,
		"winRate": 53.3,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"W",
			"L"
		],
		"recentText": "WWWWL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 5.5,
		"rankPrev": 37,
		"rankDelta": -6,
		"streamRoom": "3436094",
		"live": true,
		"heat": 1623373,
		"anchorRank": 28,
		"ob": true,
		"douyu": "南枫阿i",
		"topHeroes": [
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 122,
				"name": "獸",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 55,
				"name": "全能骑士",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 27,
				"name": "斯拉达",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202109/4d0cb81af9ab48b8bec699abea2f921c_middle.jpg",
		"avatarKey": "douyu:3436094"
	},
	{
		"id": "76561198711072662",
		"rank": 44,
		"name": "清清清清倾",
		"role": "senior",
		"score": 105.5,
		"games": 15,
		"wins": 8,
		"losses": 7,
		"draws": 0,
		"winRate": 53.3,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"W",
			"W",
			"L"
		],
		"recentText": "LWWWL",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 5.5,
		"rankPrev": 57,
		"rankDelta": 13,
		"streamRoom": "3830391",
		"live": true,
		"heat": 1232961,
		"anchorRank": 81,
		"ob": false,
		"douyu": "清清清清倾",
		"topHeroes": [
			{
				"heroId": 57,
				"name": "哈斯卡",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 24,
				"name": "昆卡",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 50,
				"name": "拉席克",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 6,
				"name": "帕克",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 20,
				"name": "风暴之灵",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 96,
				"name": "伐木机",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201812/52d7541b07020a297284e53b3c3668b3_middle.jpg",
		"avatarKey": "douyu:3830391"
	},
	{
		"id": "76561198103102185",
		"rank": 45,
		"name": "蛋饼",
		"role": "mid",
		"score": 105,
		"games": 27,
		"wins": 13,
		"losses": 14,
		"draws": 0,
		"winRate": 48.1,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"W",
			"L",
			"L",
			"L"
		],
		"recentText": "WWLLL",
		"today": {
			"games": 4,
			"wins": 1,
			"losses": 3,
			"draws": 0
		},
		"delta": 5,
		"rankPrev": 33,
		"rankDelta": -12,
		"streamRoom": "8758901",
		"live": true,
		"heat": 765890,
		"anchorRank": 10,
		"ob": true,
		"douyu": "保护我方蛋饼",
		"topHeroes": [
			{
				"heroId": 96,
				"name": "伐木机",
				"games": 6,
				"wins": 2,
				"rate": 33.3
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 95,
				"name": "马格纳斯",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 97,
				"name": "钢背兽",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202303/4c8b93f4363a4790bf56f768136c9fb9_middle.jpg",
		"avatarKey": "douyu:8758901"
	},
	{
		"id": "76561199031788100",
		"rank": 46,
		"name": "B站_阿烟Ayann",
		"role": "student",
		"score": 105,
		"games": 13,
		"wins": 7,
		"losses": 6,
		"draws": 0,
		"winRate": 53.8,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "LWLWW",
		"today": {
			"games": 1,
			"wins": 1,
			"losses": 0,
			"draws": 0
		},
		"delta": 5,
		"rankPrev": 56,
		"rankDelta": 10,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 32,
		"ob": false,
		"douyu": "B站_阿烟Ayann",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 7,
				"wins": 4,
				"rate": 57.1
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://avatars.steamstatic.com/e15883c44d586204ec9cb295e699d7a5b50d7a1e_full.jpg",
		"avatarKey": "steam:76561199031788100"
	},
	{
		"id": "76561199226831858",
		"rank": 47,
		"name": "林九鸽",
		"role": "student",
		"score": 104.5,
		"games": 32,
		"wins": 15,
		"losses": 17,
		"draws": 0,
		"winRate": 46.9,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"L",
			"W",
			"L",
			"L",
			"W"
		],
		"recentText": "LWLLW",
		"today": {
			"games": 4,
			"wins": 2,
			"losses": 2,
			"draws": 0
		},
		"delta": 4.5,
		"rankPrev": 49,
		"rankDelta": 2,
		"streamRoom": "10970886",
		"live": true,
		"heat": 601587,
		"anchorRank": 13,
		"ob": true,
		"douyu": "林九鸽",
		"topHeroes": [
			{
				"heroId": 101,
				"name": "上古巨神",
				"games": 7,
				"wins": 2,
				"rate": 28.6
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 5,
				"wins": 4,
				"rate": 80
			},
			{
				"heroId": 104,
				"name": "大地之灵",
				"games": 5,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 24,
				"name": "昆卡",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 36,
				"name": "兽王",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 2,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202207/bff5be2a3f06454e860696f232ee1b5a_middle.jpg",
		"avatarKey": "douyu:10970886"
	},
	{
		"id": "76561198314582302",
		"rank": 48,
		"name": "小时走神了",
		"role": "student",
		"score": 104.5,
		"games": 11,
		"wins": 6,
		"losses": 5,
		"draws": 0,
		"winRate": 54.5,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"W",
			"W",
			"L",
			"W"
		],
		"recentText": "LWWLW",
		"today": {
			"games": 1,
			"wins": 1,
			"losses": 0,
			"draws": 0
		},
		"delta": 4.5,
		"rankPrev": 59,
		"rankDelta": 11,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 61,
		"ob": false,
		"douyu": "小时走神了",
		"topHeroes": [
			{
				"heroId": 108,
				"name": "工程师",
				"games": 6,
				"wins": 4,
				"rate": 66.7
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 119,
				"name": "森海飞霞",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://avatars.steamstatic.com/ba060b60b24c8a2534d4762ba4076167280e9c9b_full.jpg",
		"avatarKey": "steam:76561198314582302"
	},
	{
		"id": "76561198049970506",
		"rank": 49,
		"name": "炸毛张",
		"role": "student",
		"score": 104,
		"games": 30,
		"wins": 14,
		"losses": 16,
		"draws": 0,
		"winRate": 46.7,
		"eligible": true,
		"status": "匹配中",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"L"
		],
		"recentText": "WWLWL",
		"today": {
			"games": 4,
			"wins": 2,
			"losses": 2,
			"draws": 0
		},
		"delta": 4,
		"rankPrev": 53,
		"rankDelta": 4,
		"streamRoom": "209737",
		"live": true,
		"heat": 416351,
		"anchorRank": 22,
		"ob": true,
		"douyu": "炸毛张",
		"topHeroes": [
			{
				"heroId": 111,
				"name": "孽主",
				"games": 7,
				"wins": 5,
				"rate": 71.4
			},
			{
				"heroId": 120,
				"name": "破晓辰星",
				"games": 5,
				"wins": 4,
				"rate": 80
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 58,
				"name": "暗夜魔王",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 28,
				"name": "潮汐猎人",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 94,
				"name": "半人马战行者",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202208/85964803c9a24f58b07abf2601093f67_middle.jpg",
		"avatarKey": "douyu:209737"
	},
	{
		"id": "76561198068647788",
		"rank": 50,
		"name": "sylar",
		"role": "mid",
		"score": 104,
		"games": 16,
		"wins": 8,
		"losses": 8,
		"draws": 0,
		"winRate": 50,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"L",
			"W"
		],
		"recentText": "WWWLW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 4,
		"rankPrev": 65,
		"rankDelta": 15,
		"streamRoom": "762484",
		"live": true,
		"heat": 1395673,
		"anchorRank": 7,
		"ob": true,
		"douyu": "刘嘉俊Sylar1",
		"topHeroes": [
			{
				"heroId": 54,
				"name": "克林克兹",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 71,
				"name": "炼金术士",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 15,
				"name": "变体精灵",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 8,
				"name": "敌法师",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 46,
				"name": "露娜",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202012/6fa5859ec74b4ef19fbc735f0f2abc33_middle.jpg",
		"avatarKey": "douyu:762484"
	},
	{
		"id": "76561198156492315",
		"rank": 51,
		"name": "马飞飞",
		"role": "student",
		"score": 104,
		"games": 2,
		"wins": 2,
		"losses": 0,
		"draws": 0,
		"winRate": 100,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W"
		],
		"recentText": "WW",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 4,
		"rankPrev": 48,
		"rankDelta": -3,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 103,
		"ob": false,
		"douyu": "马飞飞",
		"topHeroes": [
			{
				"heroId": 58,
				"name": "暗夜魔王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 63,
				"name": "蝙蝠骑士",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/9d815bd2834df83bb6f6ca1eda6385727c439bc8_full.jpg",
		"avatarKey": "steam:76561198156492315"
	},
	{
		"id": "76561198860450819",
		"rank": 52,
		"name": "牙牙",
		"role": "student",
		"score": 103.5,
		"games": 21,
		"wins": 10,
		"losses": 11,
		"draws": 0,
		"winRate": 47.6,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"L"
		],
		"recentText": "LLLLL",
		"today": {
			"games": 6,
			"wins": 1,
			"losses": 5,
			"draws": 0
		},
		"delta": 3.5,
		"rankPrev": 27,
		"rankDelta": -25,
		"streamRoom": "10577834",
		"live": false,
		"heat": 0,
		"anchorRank": 85,
		"ob": false,
		"douyu": "牙牙OMO",
		"topHeroes": [
			{
				"heroId": 29,
				"name": "巫医",
				"games": 7,
				"wins": 3,
				"rate": 42.9
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 85,
				"name": "干扰者",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 67,
				"name": "远古冰魄",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 48,
				"name": "戴泽",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202608/c59612bef0094127b68a45d43e1341a3_middle.jpg",
		"avatarKey": "douyu:10577834"
	},
	{
		"id": "76561199526880046",
		"rank": 53,
		"name": "猫猫栗大王",
		"role": "student",
		"score": 103.5,
		"games": 14,
		"wins": 7,
		"losses": 7,
		"draws": 0,
		"winRate": 50,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"L",
			"L"
		],
		"recentText": "WWWLL",
		"today": {
			"games": 1,
			"wins": 0,
			"losses": 1,
			"draws": 0
		},
		"delta": 3.5,
		"rankPrev": 41,
		"rankDelta": -12,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 86,
		"ob": false,
		"douyu": "猫猫栗大王",
		"topHeroes": [
			{
				"heroId": 48,
				"name": "戴泽",
				"games": 5,
				"wins": 2,
				"rate": 40
			},
			{
				"heroId": 67,
				"name": "远古冰魄",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://avatars.steamstatic.com/13b8b6d3c39e40d780849f7d11a8186873b668be_full.jpg",
		"avatarKey": "steam:76561199526880046"
	},
	{
		"id": "76561198815594872",
		"rank": 54,
		"name": "doinb",
		"role": "student",
		"score": 103,
		"games": 19,
		"wins": 9,
		"losses": 10,
		"draws": 0,
		"winRate": 47.4,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"L",
			"L",
			"W",
			"L"
		],
		"recentText": "WLLWL",
		"today": {
			"games": 3,
			"wins": 1,
			"losses": 2,
			"draws": 0
		},
		"delta": 3,
		"rankPrev": 44,
		"rankDelta": -10,
		"streamRoom": "252140",
		"live": true,
		"heat": 4006095,
		"anchorRank": 41,
		"ob": false,
		"douyu": "金咕咕金咕咕doinb",
		"topHeroes": [
			{
				"heroId": 94,
				"name": "半人马战行者",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 96,
				"name": "伐木机",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 36,
				"name": "兽王",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 53,
				"name": "黑暗贤者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202004/df57d3efec57443994b960caec579364_middle.jpg",
		"avatarKey": "douyu:252140"
	},
	{
		"id": "76561198329731900",
		"rank": 55,
		"name": "阿芳",
		"role": "student",
		"score": 103,
		"games": 19,
		"wins": 9,
		"losses": 10,
		"draws": 0,
		"winRate": 47.4,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"W",
			"W",
			"L",
			"W"
		],
		"recentText": "WWWLW",
		"today": {
			"games": 1,
			"wins": 1,
			"losses": 0,
			"draws": 0
		},
		"delta": 3,
		"rankPrev": 68,
		"rankDelta": 13,
		"streamRoom": "6752",
		"live": true,
		"heat": 6530,
		"anchorRank": 97,
		"ob": false,
		"douyu": "小芳FLo",
		"topHeroes": [
			{
				"heroId": 19,
				"name": "沙王",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 2,
				"name": "斧王",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 58,
				"name": "暗夜魔王",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 1,
				"name": "莉娜",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202309/29e58ea8e9d7459e8bb7180842710e6b_middle.jpg",
		"avatarKey": "douyu:6752"
	},
	{
		"id": "76561198148609477",
		"rank": 56,
		"name": "阿雅",
		"role": "student",
		"score": 103,
		"games": 12,
		"wins": 6,
		"losses": 6,
		"draws": 0,
		"winRate": 50,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"L",
			"L"
		],
		"recentText": "WWWLL",
		"today": {
			"games": 1,
			"wins": 0,
			"losses": 1,
			"draws": 0
		},
		"delta": 3,
		"rankPrev": 43,
		"rankDelta": -13,
		"streamRoom": "9667590",
		"live": true,
		"heat": 1760125,
		"anchorRank": 98,
		"ob": false,
		"douyu": "阿雅Midori",
		"topHeroes": [
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 108,
				"name": "工程师",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 111,
				"name": "孽主",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 23,
				"name": "宙斯",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202203/bbc55639141a40d2a6145716dca33232_middle.jpg",
		"avatarKey": "douyu:9667590"
	},
	{
		"id": "76561198346145629",
		"rank": 57,
		"name": "叶知秋",
		"role": "student",
		"score": 103,
		"games": 5,
		"wins": 3,
		"losses": 2,
		"draws": 0,
		"winRate": 60,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"L",
			"L",
			"W"
		],
		"recentText": "WWLLW",
		"today": {
			"games": 2,
			"wins": 1,
			"losses": 1,
			"draws": 0
		},
		"delta": 3,
		"rankPrev": 60,
		"rankDelta": 3,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 53,
		"ob": false,
		"douyu": "叶知秋",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://avatars.steamstatic.com/193b9a9d13ade5972fc0690b813117459422709a_full.jpg",
		"avatarKey": "steam:76561198346145629"
	},
	{
		"id": "76561198178463831",
		"rank": 58,
		"name": "解说小海",
		"role": "student",
		"score": 102.5,
		"games": 31,
		"wins": 14,
		"losses": 17,
		"draws": 0,
		"winRate": 45.2,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"W",
			"L",
			"W",
			"W",
			"L"
		],
		"recentText": "WLWWL",
		"today": {
			"games": 6,
			"wins": 4,
			"losses": 2,
			"draws": 0
		},
		"delta": 2.5,
		"rankPrev": 85,
		"rankDelta": 27,
		"streamRoom": "6800111",
		"live": true,
		"heat": 954,
		"anchorRank": 24,
		"ob": true,
		"douyu": "解说小海",
		"topHeroes": [
			{
				"heroId": 84,
				"name": "拉比克",
				"games": 6,
				"wins": 3,
				"rate": 50
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 2,
				"name": "斧王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 77,
				"name": "暗影恶魔",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201702/19/21/f7ff9d8b5fabfd21cea2a86497ca0ea2_middle.jpg",
		"avatarKey": "douyu:6800111"
	},
	{
		"id": "76561198141216409",
		"rank": 59,
		"name": "白仔",
		"role": "student",
		"score": 102.5,
		"games": 24,
		"wins": 11,
		"losses": 13,
		"draws": 0,
		"winRate": 45.8,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"L",
			"L",
			"L"
		],
		"recentText": "WLLLL",
		"today": {
			"games": 3,
			"wins": 0,
			"losses": 3,
			"draws": 0
		},
		"delta": 2.5,
		"rankPrev": 35,
		"rankDelta": -25,
		"streamRoom": "1759181",
		"live": true,
		"heat": 409972,
		"anchorRank": 20,
		"ob": true,
		"douyu": "白仔啊",
		"topHeroes": [
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 63,
				"name": "蝙蝠骑士",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 36,
				"name": "兽王",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202104/8610f94c3bea4ab1a26f70e591a366e5_middle.jpg",
		"avatarKey": "douyu:1759181"
	},
	{
		"id": "76561198317196270",
		"rank": 60,
		"name": "NO总",
		"role": "student",
		"score": 102.5,
		"games": 24,
		"wins": 11,
		"losses": 13,
		"draws": 0,
		"winRate": 45.8,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"W",
			"L",
			"W"
		],
		"recentText": "WLWLW",
		"today": {
			"games": 2,
			"wins": 1,
			"losses": 1,
			"draws": 0
		},
		"delta": 2.5,
		"rankPrev": 61,
		"rankDelta": 2,
		"streamRoom": "142488",
		"live": true,
		"heat": 1661335,
		"anchorRank": 35,
		"ob": false,
		"douyu": "Nostalie",
		"topHeroes": [
			{
				"heroId": 40,
				"name": "冥魂大帝",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 76,
				"name": "酒仙",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 58,
				"name": "暗夜魔王",
				"games": 5,
				"wins": 2,
				"rate": 40
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 28,
				"name": "潮汐猎人",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar/006/05/85/12_avatar_middle.jpg",
		"avatarKey": "douyu:142488"
	},
	{
		"id": "76561198450615245",
		"rank": 61,
		"name": "艾琳",
		"role": "student",
		"score": 102.5,
		"games": 17,
		"wins": 8,
		"losses": 9,
		"draws": 0,
		"winRate": 47.1,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"L",
			"W",
			"L"
		],
		"recentText": "LWLWL",
		"today": {
			"games": 1,
			"wins": 0,
			"losses": 1,
			"draws": 0
		},
		"delta": 2.5,
		"rankPrev": 46,
		"rankDelta": -15,
		"streamRoom": "10639765",
		"live": true,
		"heat": 2210931,
		"anchorRank": 93,
		"ob": false,
		"douyu": "艾琳bigbaby",
		"topHeroes": [
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 7,
				"wins": 5,
				"rate": 71.4
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 48,
				"name": "戴泽",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 28,
				"name": "潮汐猎人",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202304/e54172bc18c84d339075bbd07975e2b6_middle.jpg",
		"avatarKey": "douyu:10639765"
	},
	{
		"id": "76561198099691180",
		"rank": 62,
		"name": "卡卡西kkx",
		"role": "student",
		"score": 102,
		"games": 15,
		"wins": 7,
		"losses": 8,
		"draws": 0,
		"winRate": 46.7,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"L",
			"L",
			"L"
		],
		"recentText": "LWLLL",
		"today": {
			"games": 1,
			"wins": 0,
			"losses": 1,
			"draws": 0
		},
		"delta": 2,
		"rankPrev": 52,
		"rankDelta": -10,
		"streamRoom": "290799",
		"live": false,
		"heat": 0,
		"anchorRank": 52,
		"ob": false,
		"douyu": "卡卡西kkx丶",
		"topHeroes": [
			{
				"heroId": 86,
				"name": "司夜刺客",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 116,
				"name": "玛尔斯",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 20,
				"name": "风暴之灵",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201707/01/12/a85f7799371d72495a518239c048264d_middle.jpg",
		"avatarKey": "douyu:290799"
	},
	{
		"id": "76561198355144928",
		"rank": 63,
		"name": "艾斯yoona",
		"role": "senior",
		"score": 102,
		"games": 15,
		"wins": 7,
		"losses": 8,
		"draws": 0,
		"winRate": 46.7,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"W",
			"L",
			"L"
		],
		"recentText": "WLWLL",
		"today": {
			"games": 3,
			"wins": 1,
			"losses": 2,
			"draws": 0
		},
		"delta": 2,
		"rankPrev": 58,
		"rankDelta": -5,
		"streamRoom": "10229065",
		"live": true,
		"heat": 156539,
		"anchorRank": 92,
		"ob": false,
		"douyu": "艾斯yoona",
		"topHeroes": [
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 91,
				"name": "斯拉克",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 8,
				"name": "敌法师",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 15,
				"name": "变体精灵",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 105,
				"name": "恐怖利刃",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202607/9a3c1de2caf649228279eb52c1751da9_middle.jpg",
		"avatarKey": "douyu:10229065"
	},
	{
		"id": "76561198073971421",
		"rank": 64,
		"name": "zsmj",
		"role": "mid",
		"score": 101.5,
		"games": 27,
		"wins": 12,
		"losses": 15,
		"draws": 0,
		"winRate": 44.4,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"L",
			"W",
			"W"
		],
		"recentText": "LLLWW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 1.5,
		"rankPrev": 78,
		"rankDelta": 14,
		"streamRoom": "52876",
		"live": true,
		"heat": 1425370,
		"anchorRank": 49,
		"ob": false,
		"douyu": "龚建ZSMJ",
		"topHeroes": [
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 9,
				"wins": 5,
				"rate": 55.6
			},
			{
				"heroId": 33,
				"name": "狙击手",
				"games": 4,
				"wins": 3,
				"rate": 75
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 91,
				"name": "斯拉克",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 93,
				"name": "巨魔战将",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 22,
				"name": "复仇之魂",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201702/05/20/c11aca7afd581a400ed210309ab81b66_middle.jpg",
		"avatarKey": "douyu:52876"
	},
	{
		"id": "76561198098482660",
		"rank": 65,
		"name": "九朵",
		"role": "student",
		"score": 101,
		"games": 25,
		"wins": 11,
		"losses": 14,
		"draws": 0,
		"winRate": 44,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "LLLLW",
		"today": {
			"games": 4,
			"wins": 1,
			"losses": 3,
			"draws": 0
		},
		"delta": 1,
		"rankPrev": 50,
		"rankDelta": -15,
		"streamRoom": "1082972",
		"live": true,
		"heat": 306557,
		"anchorRank": 12,
		"ob": true,
		"douyu": "九朵QAQ",
		"topHeroes": [
			{
				"heroId": 120,
				"name": "破晓辰星",
				"games": 6,
				"wins": 3,
				"rate": 50
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 27,
				"name": "斯拉达",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202503/c9c813d98fcc42a6a7b7d6715a730bec_middle.jpg",
		"avatarKey": "douyu:1082972"
	},
	{
		"id": "76561198050310737",
		"rank": 66,
		"name": "YYF",
		"role": "mid",
		"score": 101,
		"games": 25,
		"wins": 11,
		"losses": 14,
		"draws": 0,
		"winRate": 44,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"W",
			"W",
			"L",
			"L"
		],
		"recentText": "WWWLL",
		"today": {
			"games": 3,
			"wins": 1,
			"losses": 2,
			"draws": 0
		},
		"delta": 1,
		"rankPrev": 62,
		"rankDelta": -4,
		"streamRoom": "9999",
		"live": true,
		"heat": 3925467,
		"anchorRank": 1,
		"ob": true,
		"douyu": "yyfyyf",
		"topHeroes": [
			{
				"heroId": 19,
				"name": "沙王",
				"games": 4,
				"wins": 4,
				"rate": 100
			},
			{
				"heroId": 61,
				"name": "编织者",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 95,
				"name": "马格纳斯",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 97,
				"name": "钢背兽",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 36,
				"name": "兽王",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 2,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201803/23/17/faa711e232041d7525a1bd695bf8fa8e_middle.jpg",
		"avatarKey": "douyu:9999"
	},
	{
		"id": "76561198103862360",
		"rank": 67,
		"name": "Swan♥",
		"role": "student",
		"score": 101,
		"games": 18,
		"wins": 8,
		"losses": 10,
		"draws": 0,
		"winRate": 44.4,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"L",
			"W"
		],
		"recentText": "WWWLW",
		"today": {
			"games": 2,
			"wins": 1,
			"losses": 1,
			"draws": 0
		},
		"delta": 1,
		"rankPrev": 70,
		"rankDelta": 3,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 37,
		"ob": false,
		"douyu": "Swan♥",
		"topHeroes": [
			{
				"heroId": 30,
				"name": "力丸",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 39,
				"name": "虚空假面",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 23,
				"name": "宙斯",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 7,
				"name": "斯温",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://avatars.steamstatic.com/f9b91f31c0437347de6e7ac0070eaf001aa8c92f_full.jpg",
		"avatarKey": "steam:76561198103862360"
	},
	{
		"id": "76561198333831974",
		"rank": 68,
		"name": "林加德bot",
		"role": "student",
		"score": 101,
		"games": 11,
		"wins": 5,
		"losses": 6,
		"draws": 0,
		"winRate": 45.5,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "LLLLW",
		"today": {
			"games": 2,
			"wins": 1,
			"losses": 1,
			"draws": 0
		},
		"delta": 1,
		"rankPrev": 72,
		"rankDelta": 4,
		"streamRoom": "12910761",
		"live": true,
		"heat": 302747,
		"anchorRank": 74,
		"ob": false,
		"douyu": "林加德bot",
		"topHeroes": [
			{
				"heroId": 84,
				"name": "拉比克",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 86,
				"name": "司夜刺客",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 69,
				"name": "裂魂人",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 28,
				"name": "潮汐猎人",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 40,
				"name": "冥魂大帝",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202610/0ddfe643b5c4479a9bcb78cc43732f3c_middle.jpg",
		"avatarKey": "douyu:12910761"
	},
	{
		"id": "76561198330054295",
		"rank": 69,
		"name": "小蝴蝶",
		"role": "student",
		"score": 100.5,
		"games": 23,
		"wins": 10,
		"losses": 13,
		"draws": 0,
		"winRate": 43.5,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "LLLLW",
		"today": {
			"games": 4,
			"wins": 1,
			"losses": 3,
			"draws": 0
		},
		"delta": 0.5,
		"rankPrev": 54,
		"rankDelta": -15,
		"streamRoom": "448014",
		"live": true,
		"heat": 207223,
		"anchorRank": 64,
		"ob": false,
		"douyu": "Spirit小蝴蝶",
		"topHeroes": [
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 6,
				"wins": 4,
				"rate": 66.7
			},
			{
				"heroId": 97,
				"name": "钢背兽",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 122,
				"name": "獸",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 116,
				"name": "玛尔斯",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 20,
				"name": "风暴之灵",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202508/793d4c8adc2b4e22a1126d85ed3474e9_middle.jpg",
		"avatarKey": "douyu:448014"
	},
	{
		"id": "76561198320380006",
		"rank": 70,
		"name": "湫汲",
		"role": "senior",
		"score": 100.5,
		"games": 16,
		"wins": 7,
		"losses": 9,
		"draws": 0,
		"winRate": 43.8,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"W",
			"W",
			"L",
			"W"
		],
		"recentText": "LWWLW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": 0.5,
		"rankPrev": 83,
		"rankDelta": 13,
		"streamRoom": "5171942",
		"live": true,
		"heat": 918355,
		"anchorRank": 82,
		"ob": false,
		"douyu": "湫汲",
		"topHeroes": [
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 8,
				"name": "敌法师",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 74,
				"name": "殁境神蚀者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 39,
				"name": "虚空假面",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202306/8f1cc05b902d4431ace7f2c53897118a_middle.jpg",
		"avatarKey": "douyu:5171942"
	},
	{
		"id": "76561199016976357",
		"rank": 71,
		"name": "小琳达",
		"role": "student",
		"score": 100.5,
		"games": 9,
		"wins": 4,
		"losses": 5,
		"draws": 0,
		"winRate": 44.4,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"L",
			"L",
			"W",
			"L"
		],
		"recentText": "WLLWL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 0.5,
		"rankPrev": 71,
		"rankDelta": 0,
		"streamRoom": "6188551",
		"live": true,
		"heat": 1043402,
		"anchorRank": 62,
		"ob": false,
		"douyu": "小琳达Linda",
		"topHeroes": [
			{
				"heroId": 29,
				"name": "巫医",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 119,
				"name": "森海飞霞",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202412/86ae0007bf364c9e888c5861159482a2_middle.jpg",
		"avatarKey": "douyu:6188551"
	},
	{
		"id": "76561198097188123",
		"rank": 72,
		"name": "白也想开Rs7",
		"role": "senior",
		"score": 100.5,
		"games": 9,
		"wins": 4,
		"losses": 5,
		"draws": 0,
		"winRate": 44.4,
		"eligible": true,
		"status": "匹配中",
		"recent": [
			"W",
			"W",
			"W",
			"L",
			"L"
		],
		"recentText": "WWWLL",
		"today": {
			"games": 3,
			"wins": 1,
			"losses": 2,
			"draws": 0
		},
		"delta": 0.5,
		"rankPrev": 67,
		"rankDelta": -5,
		"streamRoom": "6976321",
		"live": false,
		"heat": 0,
		"anchorRank": 90,
		"ob": false,
		"douyu": "白也想开Rs7",
		"topHeroes": [
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 96,
				"name": "伐木机",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 39,
				"name": "虚空假面",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 42,
				"name": "幻影刺客",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 87,
				"name": "娜迦海妖",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202512/0b41c304bed742439510aa73bd529b54_middle.jpg",
		"avatarKey": "douyu:6976321"
	},
	{
		"id": "76561198423101682",
		"rank": 73,
		"name": "小300",
		"role": "student",
		"score": 100.5,
		"games": 2,
		"wins": 1,
		"losses": 1,
		"draws": 0,
		"winRate": 50,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W"
		],
		"recentText": "LW",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": 0.5,
		"rankPrev": 73,
		"rankDelta": 0,
		"streamRoom": "8489391",
		"live": true,
		"heat": 974922,
		"anchorRank": 59,
		"ob": false,
		"douyu": "小300TwT",
		"topHeroes": [
			{
				"heroId": 29,
				"name": "巫医",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 67,
				"name": "远古冰魄",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202405/df9a98a0915c41efb99dda6d10bff320_middle.jpg",
		"avatarKey": "douyu:8489391"
	},
	{
		"id": "76561198156121089",
		"rank": 74,
		"name": "tyf唐亦风",
		"role": "student",
		"score": 99.5,
		"games": 19,
		"wins": 8,
		"losses": 11,
		"draws": 0,
		"winRate": 42.1,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"L",
			"L",
			"W"
		],
		"recentText": "LWLLW",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -0.5,
		"rankPrev": 74,
		"rankDelta": 0,
		"streamRoom": "150008",
		"live": true,
		"heat": 115428,
		"anchorRank": 23,
		"ob": true,
		"douyu": "TYF唐亦风",
		"topHeroes": [
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 77,
				"name": "暗影恶魔",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar/006/25/11/46_avatar_middle.jpg",
		"avatarKey": "douyu:150008"
	},
	{
		"id": "76561199118948427",
		"rank": 75,
		"name": "小一",
		"role": "student",
		"score": 99.5,
		"games": 5,
		"wins": 2,
		"losses": 3,
		"draws": 0,
		"winRate": 40,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"L",
			"W",
			"L",
			"W"
		],
		"recentText": "LLWLW",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -0.5,
		"rankPrev": 77,
		"rankDelta": 2,
		"streamRoom": "12926768",
		"live": true,
		"heat": 428,
		"anchorRank": 60,
		"ob": false,
		"douyu": "叫我小一吧",
		"topHeroes": [
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 85,
				"name": "干扰者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 3,
				"name": "莱恩",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202612/fc6c2b3a31eb4feda49ec11fd6b16759_middle.jpg",
		"avatarKey": "douyu:12926768"
	},
	{
		"id": "76561198939687904",
		"rank": 76,
		"name": "宝哥",
		"role": "student",
		"score": 99,
		"games": 24,
		"wins": 10,
		"losses": 14,
		"draws": 0,
		"winRate": 41.7,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"L",
			"L",
			"L",
			"L"
		],
		"recentText": "WLLLL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -1,
		"rankPrev": 79,
		"rankDelta": 3,
		"streamRoom": "67554",
		"live": true,
		"heat": 539543,
		"anchorRank": 4,
		"ob": true,
		"douyu": "ZippO宝哥",
		"topHeroes": [
			{
				"heroId": 98,
				"name": "巨牙海民",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 77,
				"name": "暗影恶魔",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 69,
				"name": "裂魂人",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 24,
				"name": "昆卡",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 28,
				"name": "潮汐猎人",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar/002/17/35/34_avatar_middle.jpg",
		"avatarKey": "douyu:67554"
	},
	{
		"id": "76561198435302155",
		"rank": 77,
		"name": "甜瓜",
		"role": "student",
		"score": 99,
		"games": 10,
		"wins": 4,
		"losses": 6,
		"draws": 0,
		"winRate": 40,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"W",
			"W",
			"L"
		],
		"recentText": "LLWWL",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": -1,
		"rankPrev": 87,
		"rankDelta": 10,
		"streamRoom": "8702345",
		"live": true,
		"heat": 983062,
		"anchorRank": 87,
		"ob": false,
		"douyu": "甜瓜不是呆瓜",
		"topHeroes": [
			{
				"heroId": 29,
				"name": "巫医",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202110/5c0b7f74e73f4c02bcec87e2a835277e_middle.jpg",
		"avatarKey": "douyu:8702345"
	},
	{
		"id": "76561198146229334",
		"rank": 78,
		"name": "K9",
		"role": "mid",
		"score": 98.5,
		"games": 15,
		"wins": 6,
		"losses": 9,
		"draws": 0,
		"winRate": 40,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"L",
			"W",
			"L"
		],
		"recentText": "LWLWL",
		"today": {
			"games": 3,
			"wins": 1,
			"losses": 2,
			"draws": 0
		},
		"delta": -1.5,
		"rankPrev": 75,
		"rankDelta": -3,
		"streamRoom": "235520",
		"live": true,
		"heat": 830128,
		"anchorRank": 34,
		"ob": false,
		"douyu": "18yearsold天残少年K9",
		"topHeroes": [
			{
				"heroId": 21,
				"name": "小小",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 6,
				"name": "帕克",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 20,
				"name": "风暴之灵",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar/013/50/64/21_avatar_middle.jpg",
		"avatarKey": "douyu:235520"
	},
	{
		"id": "76561198061944707",
		"rank": 79,
		"name": "小刘",
		"role": "mid",
		"score": 98,
		"games": 27,
		"wins": 11,
		"losses": 16,
		"draws": 0,
		"winRate": 40.7,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"W",
			"L",
			"L"
		],
		"recentText": "WLWLL",
		"today": {
			"games": 4,
			"wins": 1,
			"losses": 3,
			"draws": 0
		},
		"delta": -2,
		"rankPrev": 69,
		"rankDelta": -10,
		"streamRoom": "52887",
		"live": true,
		"heat": 510005,
		"anchorRank": 9,
		"ob": true,
		"douyu": "小刘_qq",
		"topHeroes": [
			{
				"heroId": 63,
				"name": "蝙蝠骑士",
				"games": 6,
				"wins": 5,
				"rate": 83.3
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 6,
				"wins": 2,
				"rate": 33.3
			},
			{
				"heroId": 84,
				"name": "拉比克",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 33,
				"name": "狙击手",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202302/2bd1c56ca3d5476f854ed5e3c8b9fa6c_middle.jpg",
		"avatarKey": "douyu:52887"
	},
	{
		"id": "76561198101137412",
		"rank": 80,
		"name": "电竞迟小超",
		"role": "student",
		"score": 98,
		"games": 20,
		"wins": 8,
		"losses": 12,
		"draws": 0,
		"winRate": 40,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"W",
			"W",
			"W"
		],
		"recentText": "WWWWW",
		"today": {
			"games": 4,
			"wins": 4,
			"losses": 0,
			"draws": 0
		},
		"delta": -2,
		"rankPrev": 102,
		"rankDelta": 22,
		"streamRoom": "477019",
		"live": true,
		"heat": 301256,
		"anchorRank": 88,
		"ob": false,
		"douyu": "电竞迟小超",
		"topHeroes": [
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 6,
				"wins": 4,
				"rate": 66.7
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 55,
				"name": "全能骑士",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 22,
				"name": "复仇之魂",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 34,
				"name": "瘟疫法师",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 61,
				"name": "编织者",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201805/e226b62a995c08333bc0f0e3848d72e2_middle.jpg",
		"avatarKey": "douyu:477019"
	},
	{
		"id": "76561198113556287",
		"rank": 81,
		"name": "尤娜",
		"role": "student",
		"score": 98,
		"games": 13,
		"wins": 5,
		"losses": 8,
		"draws": 0,
		"winRate": 38.5,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "LLLLW",
		"today": {
			"games": 1,
			"wins": 1,
			"losses": 0,
			"draws": 0
		},
		"delta": -2,
		"rankPrev": 90,
		"rankDelta": 9,
		"streamRoom": "11353522",
		"live": true,
		"heat": 5353,
		"anchorRank": 67,
		"ob": false,
		"douyu": "尤娜zzz",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 6,
				"wins": 2,
				"rate": 33.3
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 28,
				"name": "潮汐猎人",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 67,
				"name": "远古冰魄",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202301/6004aa74cfc3429fb35c7b65d259b9bc_middle.jpg",
		"avatarKey": "douyu:11353522"
	},
	{
		"id": "76561198049637316",
		"rank": 82,
		"name": "谢彬",
		"role": "mid",
		"score": 98,
		"games": 13,
		"wins": 5,
		"losses": 8,
		"draws": 0,
		"winRate": 38.5,
		"eligible": true,
		"status": "匹配中",
		"recent": [
			"W",
			"L",
			"W",
			"W",
			"L"
		],
		"recentText": "WLWWL",
		"today": {
			"games": 1,
			"wins": 0,
			"losses": 1,
			"draws": 0
		},
		"delta": -2,
		"rankPrev": 76,
		"rankDelta": -6,
		"streamRoom": "110",
		"live": true,
		"heat": 1573532,
		"anchorRank": 95,
		"ob": false,
		"douyu": "谢彬DD",
		"topHeroes": [
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 50,
				"name": "拉席克",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 84,
				"name": "拉比克",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 86,
				"name": "司夜刺客",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201804/06f34dadc391956ce43e714464a91671_middle.jpg",
		"avatarKey": "douyu:110"
	},
	{
		"id": "76561198180878770",
		"rank": 83,
		"name": "张子豪",
		"role": "student",
		"score": 98,
		"games": 6,
		"wins": 2,
		"losses": 4,
		"draws": 0,
		"winRate": 33.3,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"L",
			"L",
			"L"
		],
		"recentText": "WWLLL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -2,
		"rankPrev": 84,
		"rankDelta": 1,
		"streamRoom": "6537826",
		"live": false,
		"heat": 0,
		"anchorRank": 69,
		"ob": false,
		"douyu": "张子豪wiz",
		"topHeroes": [
			{
				"heroId": 84,
				"name": "拉比克",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202611/ca5d5beef07a47ce9cfa7e28c748f3e3_middle.jpg",
		"avatarKey": "douyu:6537826"
	},
	{
		"id": "76561198105474922",
		"rank": 84,
		"name": "折枝狐狸",
		"role": "student",
		"score": 97.5,
		"games": 25,
		"wins": 10,
		"losses": 15,
		"draws": 0,
		"winRate": 40,
		"eligible": true,
		"status": "匹配中",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"W"
		],
		"recentText": "WWLWW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": -2.5,
		"rankPrev": 93,
		"rankDelta": 9,
		"streamRoom": "587934",
		"live": true,
		"heat": 74217,
		"anchorRank": 14,
		"ob": true,
		"douyu": "折枝狐狸",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 9,
				"wins": 5,
				"rate": 55.6
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 6,
				"wins": 3,
				"rate": 50
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 35,
				"name": "术士",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 73,
				"name": "沉默术士",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 85,
				"name": "干扰者",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201804/01a02e377a7903ea5f27f6c057408844_middle.jpg",
		"avatarKey": "douyu:587934"
	},
	{
		"id": "76561198051157922",
		"rank": 85,
		"name": "longdd",
		"role": "mid",
		"score": 97,
		"games": 30,
		"wins": 12,
		"losses": 18,
		"draws": 0,
		"winRate": 40,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"L",
			"W",
			"W"
		],
		"recentText": "LLLWW",
		"today": {
			"games": 4,
			"wins": 2,
			"losses": 2,
			"draws": 0
		},
		"delta": -3,
		"rankPrev": 88,
		"rankDelta": 3,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 45,
		"ob": false,
		"douyu": "longdd",
		"topHeroes": [
			{
				"heroId": 61,
				"name": "编织者",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 3,
				"wins": 3,
				"rate": 100
			},
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 23,
				"name": "宙斯",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 71,
				"name": "炼金术士",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://avatars.steamstatic.com/cbdbc779bad62511ec41f718995fb0a57a95ec73_full.jpg",
		"avatarKey": "steam:76561198051157922"
	},
	{
		"id": "76561198828193312",
		"rank": 86,
		"name": "猛龙",
		"role": "student",
		"score": 97,
		"games": 23,
		"wins": 9,
		"losses": 14,
		"draws": 0,
		"winRate": 39.1,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"L",
			"L",
			"L",
			"L"
		],
		"recentText": "WLLLL",
		"today": {
			"games": 4,
			"wins": 0,
			"losses": 4,
			"draws": 0
		},
		"delta": -3,
		"rankPrev": 55,
		"rankDelta": -31,
		"streamRoom": "7286108",
		"live": true,
		"heat": 815059,
		"anchorRank": 11,
		"ob": true,
		"douyu": "一只猛龙丶",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 10,
				"wins": 7,
				"rate": 70
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 3,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 23,
				"name": "宙斯",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202407/12c748c5e7ae47e7967505a64384f72c_middle.jpg",
		"avatarKey": "douyu:7286108"
	},
	{
		"id": "76561198069346783",
		"rank": 87,
		"name": "820邹倚天",
		"role": "student",
		"score": 97,
		"games": 16,
		"wins": 6,
		"losses": 10,
		"draws": 0,
		"winRate": 37.5,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"W",
			"L",
			"L"
		],
		"recentText": "WLWLL",
		"today": {
			"games": 3,
			"wins": 1,
			"losses": 2,
			"draws": 0
		},
		"delta": -3,
		"rankPrev": 82,
		"rankDelta": -5,
		"streamRoom": "507882",
		"live": true,
		"heat": 963852,
		"anchorRank": 30,
		"ob": false,
		"douyu": "820邹倚天",
		"topHeroes": [
			{
				"heroId": 5,
				"name": "风行者",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 58,
				"name": "暗夜魔王",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 28,
				"name": "潮汐猎人",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar/012/98/68/04_avatar_middle.jpg",
		"avatarKey": "douyu:507882"
	},
	{
		"id": "76561198351689216",
		"rank": 88,
		"name": "TK",
		"role": "senior",
		"score": 96.5,
		"games": 14,
		"wins": 5,
		"losses": 9,
		"draws": 0,
		"winRate": 35.7,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"W",
			"L",
			"W",
			"L"
		],
		"recentText": "WWLWL",
		"today": {
			"games": 4,
			"wins": 2,
			"losses": 2,
			"draws": 0
		},
		"delta": -3.5,
		"rankPrev": 92,
		"rankDelta": 4,
		"streamRoom": "8217471",
		"live": true,
		"heat": 375661,
		"anchorRank": 38,
		"ob": false,
		"douyu": "TKclass",
		"topHeroes": [
			{
				"heroId": 5,
				"name": "风行者",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 63,
				"name": "蝙蝠骑士",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 36,
				"name": "兽王",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202205/fdd7a915425749049a71eea36e11a48c_middle.jpg",
		"avatarKey": "douyu:8217471"
	},
	{
		"id": "76561199211346007",
		"rank": 89,
		"name": "Vv是蔚蔚",
		"role": "student",
		"score": 96.5,
		"games": 7,
		"wins": 2,
		"losses": 5,
		"draws": 0,
		"winRate": 28.6,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "LLLLW",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -3.5,
		"rankPrev": 86,
		"rankDelta": -3,
		"streamRoom": "8402192",
		"live": true,
		"heat": 213391,
		"anchorRank": 39,
		"ob": false,
		"douyu": "Vv是蔚蔚",
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202201/167913ed21f545099172cf3eac9865ab_middle.jpg",
		"avatarKey": "douyu:8402192"
	},
	{
		"id": "76561198326318571",
		"rank": 90,
		"name": "斗鸡",
		"role": "student",
		"score": 96,
		"games": 19,
		"wins": 7,
		"losses": 12,
		"draws": 0,
		"winRate": 36.8,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"L"
		],
		"recentText": "LLLLL",
		"today": {
			"games": 4,
			"wins": 0,
			"losses": 4,
			"draws": 0
		},
		"delta": -4,
		"rankPrev": 63,
		"rankDelta": -27,
		"streamRoom": "2706482",
		"live": true,
		"heat": 280784,
		"anchorRank": 71,
		"ob": false,
		"douyu": "斗鸡dougay",
		"topHeroes": [
			{
				"heroId": 55,
				"name": "全能骑士",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 94,
				"name": "半人马战行者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 7,
				"name": "斯温",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 52,
				"name": "噬魂鬼",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202411/c092bc209bd94d31aecb265d7f5cd3ce_middle.jpg",
		"avatarKey": "douyu:2706482"
	},
	{
		"id": "76561198128294443",
		"rank": 91,
		"name": "flyfly",
		"role": "senior",
		"score": 96,
		"games": 5,
		"wins": 1,
		"losses": 4,
		"draws": 0,
		"winRate": 20,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"W",
			"L",
			"L",
			"L",
			"L"
		],
		"recentText": "WLLLL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -4,
		"rankPrev": 91,
		"rankDelta": 0,
		"streamRoom": "113059",
		"live": false,
		"heat": 0,
		"anchorRank": 43,
		"ob": false,
		"douyu": "flyflyyyyy",
		"topHeroes": [
			{
				"heroId": 68,
				"name": "熊战士",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 7,
				"name": "斯温",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202305/9b44d99981ab402385708df82fd51afe_middle.jpg",
		"avatarKey": "douyu:113059"
	},
	{
		"id": "76561198099747667",
		"rank": 92,
		"name": "棋迷",
		"role": "student",
		"score": 95.5,
		"games": 31,
		"wins": 12,
		"losses": 19,
		"draws": 0,
		"winRate": 38.7,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"W",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "WLLLW",
		"today": {
			"games": 7,
			"wins": 2,
			"losses": 5,
			"draws": 0
		},
		"delta": -4.5,
		"rankPrev": 80,
		"rankDelta": -12,
		"streamRoom": "6384873",
		"live": true,
		"heat": 694,
		"anchorRank": 76,
		"ob": false,
		"douyu": "棋迷lyyyyyy",
		"topHeroes": [
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 6,
				"wins": 3,
				"rate": 50
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 84,
				"name": "拉比克",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 86,
				"name": "司夜刺客",
				"games": 2,
				"wins": 1,
				"rate": 50
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201902/366657e181004ccf955262ee7fe6f8e9_middle.jpg",
		"avatarKey": "douyu:6384873"
	},
	{
		"id": "76561198425402901",
		"rank": 93,
		"name": "洛宝",
		"role": "student",
		"score": 95.5,
		"games": 3,
		"wins": 0,
		"losses": 3,
		"draws": 0,
		"winRate": 0,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"L",
			"L"
		],
		"recentText": "LLL",
		"today": {
			"games": 2,
			"wins": 0,
			"losses": 2,
			"draws": 0
		},
		"delta": -4.5,
		"rankPrev": 81,
		"rankDelta": -12,
		"streamRoom": "6364855",
		"live": true,
		"heat": 823262,
		"anchorRank": 80,
		"ob": false,
		"douyu": "洛是洛宝的洛",
		"topHeroes": [
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 67,
				"name": "远古冰魄",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202607/6d4fd1468ee24a7bb8d63b7f44f214f3_middle.jpg",
		"avatarKey": "douyu:6364855"
	},
	{
		"id": "76561198093744914",
		"rank": 94,
		"name": "预言家",
		"role": "student",
		"score": 95,
		"games": 22,
		"wins": 8,
		"losses": 14,
		"draws": 0,
		"winRate": 36.4,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"W",
			"L",
			"W",
			"L"
		],
		"recentText": "LWLWL",
		"today": {
			"games": 2,
			"wins": 1,
			"losses": 1,
			"draws": 0
		},
		"delta": -5,
		"rankPrev": 95,
		"rankDelta": 1,
		"streamRoom": "19389",
		"live": false,
		"heat": 0,
		"anchorRank": 101,
		"ob": false,
		"douyu": "预言家lol",
		"topHeroes": [
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 5,
				"wins": 4,
				"rate": 80
			},
			{
				"heroId": 61,
				"name": "编织者",
				"games": 4,
				"wins": 2,
				"rate": 50
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 119,
				"name": "森海飞霞",
				"games": 2,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202412/12a12b2c18e646489bf40ed1ed33f36c_middle.jpg",
		"avatarKey": "douyu:19389"
	},
	{
		"id": "76561198142644856",
		"rank": 95,
		"name": "Ero",
		"role": "student",
		"score": 95,
		"games": 22,
		"wins": 8,
		"losses": 14,
		"draws": 0,
		"winRate": 36.4,
		"eligible": true,
		"status": "匹配中",
		"recent": [
			"W",
			"L",
			"W",
			"L",
			"W"
		],
		"recentText": "WLWLW",
		"today": {
			"games": 4,
			"wins": 2,
			"losses": 2,
			"draws": 0
		},
		"delta": -5,
		"rankPrev": 96,
		"rankDelta": 1,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 33,
		"ob": false,
		"douyu": "Ero",
		"topHeroes": [
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 95,
				"name": "马格纳斯",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 27,
				"name": "斯拉达",
				"games": 1,
				"wins": 1,
				"rate": 100
			}
		],
		"avatar": "https://avatars.steamstatic.com/c94633f1303787c7164b7833b0d964e87dc1217d_full.jpg",
		"avatarKey": "steam:76561198142644856"
	},
	{
		"id": "76561199016981126",
		"rank": 96,
		"name": "小野酱ww",
		"role": "student",
		"score": 95,
		"games": 15,
		"wins": 5,
		"losses": 10,
		"draws": 0,
		"winRate": 33.3,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"L",
			"L",
			"L",
			"W",
			"L"
		],
		"recentText": "LLLWL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -5,
		"rankPrev": 94,
		"rankDelta": -2,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 65,
		"ob": false,
		"douyu": "小野酱ww",
		"topHeroes": [
			{
				"heroId": 85,
				"name": "干扰者",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 83,
				"name": "不朽尸王",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://avatars.steamstatic.com/ea952bddc5df523f2550124b8927709a214bddb6_full.jpg",
		"avatarKey": "steam:76561199016981126"
	},
	{
		"id": "76561198320687010",
		"rank": 97,
		"name": "小铅笔",
		"role": "mid",
		"score": 94,
		"games": 11,
		"wins": 3,
		"losses": 8,
		"draws": 0,
		"winRate": 27.3,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"W",
			"W",
			"L",
			"L"
		],
		"recentText": "LWWLL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -6,
		"rankPrev": 98,
		"rankDelta": 1,
		"streamRoom": "703246",
		"live": true,
		"heat": 440437,
		"anchorRank": 66,
		"ob": false,
		"douyu": "小铅笔HB",
		"topHeroes": [
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 50,
				"name": "拉席克",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 58,
				"name": "暗夜魔王",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 103,
				"name": "灰烬之灵",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202312/3b61ca07a56e4e378d88cea3e8707fbb_middle.jpg",
		"avatarKey": "douyu:703246"
	},
	{
		"id": "76561198094396953",
		"rank": 98,
		"name": "爱丝艾芙",
		"role": "student",
		"score": 93,
		"games": 21,
		"wins": 7,
		"losses": 14,
		"draws": 0,
		"winRate": 33.3,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"W",
			"L",
			"L",
			"L"
		],
		"recentText": "LWLLL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -7,
		"rankPrev": 100,
		"rankDelta": 2,
		"streamRoom": "12408207",
		"live": true,
		"heat": 976811,
		"anchorRank": 84,
		"ob": false,
		"douyu": "爱丝艾芙",
		"topHeroes": [
			{
				"heroId": 35,
				"name": "术士",
				"games": 5,
				"wins": 3,
				"rate": 60
			},
			{
				"heroId": 70,
				"name": "矮人直升机",
				"games": 5,
				"wins": 2,
				"rate": 40
			},
			{
				"heroId": 60,
				"name": "赏金猎人",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 94,
				"name": "半人马战行者",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 3,
				"name": "莱恩",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202501/4f06681b97d4400793494562e80a19c8_middle.jpg",
		"avatarKey": "douyu:12408207"
	},
	{
		"id": "76561198368622514",
		"rank": 99,
		"name": "白一飞",
		"role": "student",
		"score": 92.5,
		"games": 33,
		"wins": 12,
		"losses": 21,
		"draws": 0,
		"winRate": 36.4,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "LLLLW",
		"today": {
			"games": 7,
			"wins": 2,
			"losses": 5,
			"draws": 0
		},
		"delta": -7.5,
		"rankPrev": 89,
		"rankDelta": -10,
		"streamRoom": "882463",
		"live": true,
		"heat": 227116,
		"anchorRank": 89,
		"ob": false,
		"douyu": "白一飞丶",
		"topHeroes": [
			{
				"heroId": 5,
				"name": "风行者",
				"games": 8,
				"wins": 2,
				"rate": 25
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 7,
				"wins": 6,
				"rate": 85.7
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 5,
				"wins": 1,
				"rate": 20
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 2,
				"wins": 1,
				"rate": 50
			},
			{
				"heroId": 55,
				"name": "全能骑士",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202510/f61281198eca401380197c665c24621b_middle.jpg",
		"avatarKey": "douyu:882463"
	},
	{
		"id": "76561199022765223",
		"rank": 100,
		"name": "sed",
		"role": "student",
		"score": 92,
		"games": 31,
		"wins": 11,
		"losses": 20,
		"draws": 0,
		"winRate": 35.5,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"W",
			"L",
			"W"
		],
		"recentText": "LLWLW",
		"today": {
			"games": 3,
			"wins": 2,
			"losses": 1,
			"draws": 0
		},
		"delta": -8,
		"rankPrev": 103,
		"rankDelta": 3,
		"streamRoom": "7546",
		"live": true,
		"heat": 249678,
		"anchorRank": 17,
		"ob": true,
		"douyu": "igmacsed",
		"topHeroes": [
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 52,
				"name": "噬魂鬼",
				"games": 4,
				"wins": 1,
				"rate": 25
			},
			{
				"heroId": 40,
				"name": "冥魂大帝",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 34,
				"name": "瘟疫法师",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 87,
				"name": "娜迦海妖",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 36,
				"name": "兽王",
				"games": 2,
				"wins": 2,
				"rate": 100
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201805/1536890f1c740b614697b971c5d579a8_middle.jpg",
		"avatarKey": "douyu:7546"
	},
	{
		"id": "76561199030672947",
		"rank": 101,
		"name": "朝朝",
		"role": "student",
		"score": 92,
		"games": 24,
		"wins": 8,
		"losses": 16,
		"draws": 0,
		"winRate": 33.3,
		"eligible": true,
		"status": "匹配中",
		"recent": [
			"W",
			"L",
			"W",
			"W",
			"L"
		],
		"recentText": "WLWWL",
		"today": {
			"games": 1,
			"wins": 0,
			"losses": 1,
			"draws": 0
		},
		"delta": -8,
		"rankPrev": 99,
		"rankDelta": -2,
		"streamRoom": "9105451",
		"live": true,
		"heat": 985087,
		"anchorRank": 72,
		"ob": false,
		"douyu": "哎呀朝朝",
		"topHeroes": [
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 5,
				"wins": 4,
				"rate": 80
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 5,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202402/849da00fde6149a28e98609e1f62076c_middle.jpg",
		"avatarKey": "douyu:9105451"
	},
	{
		"id": "76561198316053183",
		"rank": 102,
		"name": "沉默整个宇宙",
		"role": "student",
		"score": 91,
		"games": 20,
		"wins": 6,
		"losses": 14,
		"draws": 0,
		"winRate": 30,
		"eligible": true,
		"status": "比赛中",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"L"
		],
		"recentText": "LLLLL",
		"today": {
			"games": 2,
			"wins": 0,
			"losses": 2,
			"draws": 0
		},
		"delta": -9,
		"rankPrev": 97,
		"rankDelta": -5,
		"streamRoom": "",
		"live": false,
		"heat": 0,
		"anchorRank": 79,
		"ob": false,
		"douyu": "沉默整个宇宙",
		"topHeroes": [
			{
				"heroId": 36,
				"name": "兽王",
				"games": 5,
				"wins": 2,
				"rate": 40
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 84,
				"name": "拉比克",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 99,
				"name": "天怒法师",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 48,
				"name": "戴泽",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://avatars.steamstatic.com/8f8186acdcf85c2cd3d111b8200356a0fc98872d_full.jpg",
		"avatarKey": "steam:76561198316053183"
	},
	{
		"id": "76561198096443438",
		"rank": 103,
		"name": "圣子华炼",
		"role": "senior",
		"score": 87.5,
		"games": 27,
		"wins": 8,
		"losses": 19,
		"draws": 0,
		"winRate": 29.6,
		"eligible": true,
		"status": "待匹配",
		"recent": [
			"L",
			"L",
			"L",
			"L",
			"W"
		],
		"recentText": "LLLLW",
		"today": {
			"games": 4,
			"wins": 1,
			"losses": 3,
			"draws": 0
		},
		"delta": -12.5,
		"rankPrev": 101,
		"rankDelta": -2,
		"streamRoom": "686685",
		"live": false,
		"heat": 0,
		"anchorRank": 26,
		"ob": true,
		"douyu": "圣子华炼dota2",
		"topHeroes": [
			{
				"heroId": 7,
				"name": "斯温",
				"games": 5,
				"wins": 2,
				"rate": 40
			},
			{
				"heroId": 54,
				"name": "克林克兹",
				"games": 3,
				"wins": 2,
				"rate": 66.7
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 3,
				"wins": 1,
				"rate": 33.3
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 2,
				"wins": 2,
				"rate": 100
			},
			{
				"heroId": 17,
				"name": "帕吉",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 0,
				"name": "主宰",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202602/25eb63a6f62b4843a17a39a65999b712_middle.jpg",
		"avatarKey": "douyu:686685"
	},
	{
		"id": "76561198064914641",
		"rank": 104,
		"name": "正能量男孩wzy",
		"role": "senior",
		"score": 82.5,
		"games": 14,
		"wins": 1,
		"losses": 13,
		"draws": 0,
		"winRate": 7.1,
		"eligible": true,
		"status": "等待入房",
		"recent": [
			"L",
			"L",
			"L",
			"W",
			"L"
		],
		"recentText": "LLLWL",
		"today": {
			"games": 0,
			"wins": 0,
			"losses": 0,
			"draws": 0
		},
		"delta": -17.5,
		"rankPrev": 104,
		"rankDelta": 0,
		"streamRoom": "254415",
		"live": true,
		"heat": 650886,
		"anchorRank": 77,
		"ob": false,
		"douyu": "正能量男孩wzy",
		"topHeroes": [
			{
				"heroId": 46,
				"name": "露娜",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 2,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 96,
				"name": "伐木机",
				"games": 1,
				"wins": 1,
				"rate": 100
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 1,
				"wins": 0,
				"rate": 0
			},
			{
				"heroId": 20,
				"name": "风暴之灵",
				"games": 1,
				"wins": 0,
				"rate": 0
			}
		],
		"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202104/c2d19538ac3f469cafa2bc9e2e17edd4_middle.jpg",
		"avatarKey": "douyu:254415"
	}
];

export const CDEC_ROLE_LEADERS: readonly CdecRoleLeader[] = [
	{
		"key": "senior",
		"name": "高级导师",
		"short": "高导",
		"scope": "每队可 1 或 2 名",
		"note": "两名高级导师同队时，随机一位担任队长。",
		"player": {
			"id": "76561198090224486",
			"rank": 12,
			"name": "xxs",
			"role": "senior",
			"score": 115.5,
			"games": 13,
			"wins": 10,
			"losses": 3,
			"draws": 0,
			"winRate": 76.9,
			"eligible": true,
			"status": "待匹配",
			"recent": [
				"W",
				"W",
				"W",
				"L",
				"L"
			],
			"recentText": "WWWLL",
			"today": {
				"games": 2,
				"wins": 0,
				"losses": 2,
				"draws": 0
			},
			"delta": 15.5,
			"rankPrev": 4,
			"rankDelta": -8,
			"streamRoom": "12902536",
			"live": true,
			"heat": 895015,
			"anchorRank": 48,
			"ob": false,
			"douyu": "Xxsxxs-",
			"topHeroes": [
				{
					"heroId": 19,
					"name": "沙王",
					"games": 3,
					"wins": 3,
					"rate": 100
				},
				{
					"heroId": 71,
					"name": "炼金术士",
					"games": 2,
					"wins": 2,
					"rate": 100
				},
				{
					"heroId": 122,
					"name": "獸",
					"games": 2,
					"wins": 2,
					"rate": 100
				},
				{
					"heroId": 116,
					"name": "玛尔斯",
					"games": 2,
					"wins": 1,
					"rate": 50
				},
				{
					"heroId": 53,
					"name": "黑暗贤者",
					"games": 1,
					"wins": 1,
					"rate": 100
				},
				{
					"heroId": 63,
					"name": "蝙蝠骑士",
					"games": 1,
					"wins": 1,
					"rate": 100
				}
			],
			"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202010/cb9c9ea4648d42e0a0d07f87e6a335a0_middle.jpg",
			"avatarKey": "douyu:12902536"
		}
	},
	{
		"key": "mid",
		"name": "中级导师",
		"short": "中导",
		"scope": "每队可 1 或 2 名",
		"note": "与一名高级导师同队时由高级导师任队长；单独带队时是唯一导师。",
		"player": {
			"id": "76561198064657097",
			"rank": 3,
			"name": "tzy",
			"role": "mid",
			"score": 121.5,
			"games": 23,
			"wins": 16,
			"losses": 7,
			"draws": 0,
			"winRate": 69.6,
			"eligible": true,
			"status": "比赛中",
			"recent": [
				"W",
				"W",
				"L",
				"W",
				"W"
			],
			"recentText": "WWLWW",
			"today": {
				"games": 4,
				"wins": 3,
				"losses": 1,
				"draws": 0
			},
			"delta": 21.5,
			"rankPrev": 8,
			"rankDelta": 5,
			"streamRoom": "5340978",
			"live": true,
			"heat": 6191,
			"anchorRank": 47,
			"ob": false,
			"douyu": "Tzyyyy丶",
			"topHeroes": [
				{
					"heroId": 66,
					"name": "末日使者",
					"games": 5,
					"wins": 3,
					"rate": 60
				},
				{
					"heroId": 36,
					"name": "兽王",
					"games": 3,
					"wins": 3,
					"rate": 100
				},
				{
					"heroId": 75,
					"name": "狼人",
					"games": 3,
					"wins": 2,
					"rate": 66.7
				},
				{
					"heroId": 19,
					"name": "沙王",
					"games": 2,
					"wins": 2,
					"rate": 100
				},
				{
					"heroId": 122,
					"name": "獸",
					"games": 2,
					"wins": 2,
					"rate": 100
				},
				{
					"heroId": 27,
					"name": "斯拉达",
					"games": 1,
					"wins": 1,
					"rate": 100
				}
			],
			"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/201809/b047a23870c791b2e33fbf043cea6510_middle.jpg",
			"avatarKey": "douyu:5340978"
		}
	},
	{
		"key": "student",
		"name": "学员",
		"short": "学员",
		"scope": "每队 3 或 4 名",
		"note": "每队 3–4 人，由双方队长按顺序交替挑选，最后一名自动归队。",
		"player": {
			"id": "76561198840251113",
			"rank": 1,
			"name": "狗哥",
			"role": "student",
			"score": 128.5,
			"games": 23,
			"wins": 18,
			"losses": 5,
			"draws": 0,
			"winRate": 78.3,
			"eligible": true,
			"status": "待匹配",
			"recent": [
				"L",
				"W",
				"W",
				"W",
				"W"
			],
			"recentText": "LWWWW",
			"today": {
				"games": 5,
				"wins": 4,
				"losses": 1,
				"draws": 0
			},
			"delta": 28.5,
			"rankPrev": 1,
			"rankDelta": 0,
			"streamRoom": "312407",
			"live": false,
			"heat": 0,
			"anchorRank": 5,
			"ob": true,
			"douyu": "叁肆叁肆",
			"topHeroes": [
				{
					"heroId": 19,
					"name": "沙王",
					"games": 4,
					"wins": 4,
					"rate": 100
				},
				{
					"heroId": 5,
					"name": "风行者",
					"games": 3,
					"wins": 1,
					"rate": 33.3
				},
				{
					"heroId": 21,
					"name": "小小",
					"games": 2,
					"wins": 2,
					"rate": 100
				},
				{
					"heroId": 37,
					"name": "痛苦女王",
					"games": 2,
					"wins": 2,
					"rate": 100
				},
				{
					"heroId": 47,
					"name": "龙骑士",
					"games": 2,
					"wins": 2,
					"rate": 100
				},
				{
					"heroId": 12,
					"name": "撼地者",
					"games": 1,
					"wins": 1,
					"rate": 100
				}
			],
			"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202002/d5663701004c44a283115a323734e862_middle.jpg",
			"avatarKey": "douyu:312407"
		}
	}
];

export const CDEC_PAIRS: readonly CdecPair[] = [
	{
		"mentor": {
			"id": "76561198100837535",
			"name": "林仔",
			"role": "mid"
		},
		"student": {
			"id": "76561198840251113",
			"name": "狗哥",
			"role": "student"
		},
		"games": 6,
		"wins": 6,
		"rate": 100
	},
	{
		"mentor": {
			"id": "76561198100837535",
			"name": "林仔",
			"role": "mid"
		},
		"student": {
			"id": "76561199275773948",
			"name": "煊宝",
			"role": "student"
		},
		"games": 6,
		"wins": 5,
		"rate": 83.3
	},
	{
		"mentor": {
			"id": "76561198162483696",
			"name": "emo",
			"role": "senior"
		},
		"student": {
			"id": "76561198047850023",
			"name": "小黑",
			"role": "student"
		},
		"games": 5,
		"wins": 5,
		"rate": 100
	},
	{
		"mentor": {
			"id": "76561198090681764",
			"name": "霸气",
			"role": "senior"
		},
		"student": {
			"id": "76561199275773948",
			"name": "煊宝",
			"role": "student"
		},
		"games": 5,
		"wins": 5,
		"rate": 100
	},
	{
		"mentor": {
			"id": "76561198050403391",
			"name": "zhou",
			"role": "mid"
		},
		"student": {
			"id": "76561198096592850",
			"name": "就是锐Ray",
			"role": "student"
		},
		"games": 7,
		"wins": 4,
		"rate": 57.1
	},
	{
		"mentor": {
			"id": "76561198067128891",
			"name": "maybe",
			"role": "senior"
		},
		"student": {
			"id": "76561198103862360",
			"name": "Swan♥",
			"role": "student"
		},
		"games": 5,
		"wins": 4,
		"rate": 80
	},
	{
		"mentor": {
			"id": "76561198100837535",
			"name": "林仔",
			"role": "mid"
		},
		"student": {
			"id": "76561198141235160",
			"name": "南枫",
			"role": "student"
		},
		"games": 5,
		"wins": 4,
		"rate": 80
	},
	{
		"mentor": {
			"id": "76561198100837535",
			"name": "林仔",
			"role": "mid"
		},
		"student": {
			"id": "76561198096592850",
			"name": "就是锐Ray",
			"role": "student"
		},
		"games": 5,
		"wins": 4,
		"rate": 80
	},
	{
		"mentor": {
			"id": "76561198100837535",
			"name": "林仔",
			"role": "mid"
		},
		"student": {
			"id": "76561198049970506",
			"name": "炸毛张",
			"role": "student"
		},
		"games": 5,
		"wins": 4,
		"rate": 80
	},
	{
		"mentor": {
			"id": "76561198048774243",
			"name": "hao",
			"role": "mid"
		},
		"student": {
			"id": "76561198371079398",
			"name": "骇客",
			"role": "student"
		},
		"games": 4,
		"wins": 4,
		"rate": 100
	},
	{
		"mentor": {
			"id": "76561198064657097",
			"name": "tzy",
			"role": "mid"
		},
		"student": {
			"id": "76561198371079398",
			"name": "骇客",
			"role": "student"
		},
		"games": 4,
		"wins": 4,
		"rate": 100
	},
	{
		"mentor": {
			"id": "76561198073971421",
			"name": "zsmj",
			"role": "mid"
		},
		"student": {
			"id": "76561198371079398",
			"name": "骇客",
			"role": "student"
		},
		"games": 4,
		"wins": 4,
		"rate": 100
	}
];

export const CDEC_PAIRS_TOTAL = 1072;

export const CDEC_MATCHES: readonly CdecMatch[] = [
	{
		"id": 8600000202,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 33,
		"direScore": 31,
		"start": 1798558893,
		"endedAt": 1798562147,
		"durationSec": 3254,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 113,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000201,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 19,
		"direScore": 11,
		"start": 1798558792,
		"endedAt": 1798561544,
		"durationSec": 2752,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 1,
				"heroId": 71,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 1,
				"heroId": 50,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 73,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000200,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 38,
		"direScore": 21,
		"start": 1798558210,
		"endedAt": 1798561725,
		"durationSec": 3515,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 54,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 2,
				"heroId": 37,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 24,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000199,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 42,
		"direScore": 35,
		"start": 1798557824,
		"endedAt": 1798561363,
		"durationSec": 3539,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 1,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 1,
				"heroId": 39,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 1,
				"heroId": 67,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 34,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 98,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 76,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 112,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000198,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 40,
		"direScore": 55,
		"start": 1798557225,
		"endedAt": 1798561122,
		"durationSec": 3897,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 63,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 75,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 33,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 53,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 2,
				"heroId": 69,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000197,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 31,
		"direScore": 33,
		"start": 1798555855,
		"endedAt": 1798559725,
		"durationSec": 3870,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 1,
				"heroId": 96,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 1,
				"heroId": 48,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 1,
				"heroId": 3,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 75,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000196,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 41,
		"direScore": 18,
		"start": 1798555400,
		"endedAt": 1798558494,
		"durationSec": 3094,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 27,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 1,
				"heroId": 18,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 2,
				"heroId": 50,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 101,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 40,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000195,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 44,
		"direScore": 18,
		"start": 1798553916,
		"endedAt": 1798556996,
		"durationSec": 3080,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 116,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 1,
				"heroId": 86,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 91,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 2,
				"heroId": 3,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 2,
				"heroId": 73,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000194,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 22,
		"direScore": 32,
		"start": 1798553775,
		"endedAt": 1798556713,
		"durationSec": 2938,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 27,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 94,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 3,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000193,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 46,
		"direScore": 34,
		"start": 1798553753,
		"endedAt": 1798558023,
		"durationSec": 4270,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 8,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 24,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": 63,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000192,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 65,
		"direScore": 48,
		"start": 1798553701,
		"endedAt": 1798558676,
		"durationSec": 4975,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 122,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 2,
				"heroId": 20,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 85,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000191,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 62,
		"direScore": 34,
		"start": 1798553373,
		"endedAt": 1798557476,
		"durationSec": 4103,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 1,
				"heroId": 12,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"side": 1,
				"heroId": 119,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 2,
				"heroId": 39,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 86,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 2,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000190,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 16,
		"direScore": 30,
		"start": 1798552240,
		"endedAt": 1798555154,
		"durationSec": 2914,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 1,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 2,
				"heroId": 50,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000189,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 21,
		"direScore": 28,
		"start": 1798551369,
		"endedAt": 1798555093,
		"durationSec": 3724,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 104,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 109,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 35,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 45,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 2,
				"heroId": 48,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000188,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 2,
		"direScore": 19,
		"start": 1798550988,
		"endedAt": 1798553068,
		"durationSec": 2080,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 1,
				"heroId": 96,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 1,
				"heroId": 7,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 91,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 76,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000187,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 12,
		"direScore": 43,
		"start": 1798550620,
		"endedAt": 1798553570,
		"durationSec": 2950,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 95,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 69,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 18,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000186,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 40,
		"direScore": 16,
		"start": 1798550492,
		"endedAt": 1798553585,
		"durationSec": 3093,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 1,
				"heroId": 123,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"side": 2,
				"heroId": 7,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000185,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 21,
		"direScore": 33,
		"start": 1798549541,
		"endedAt": 1798553175,
		"durationSec": 3634,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 1,
				"heroId": 63,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 119,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 2,
				"heroId": 6,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 109,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000184,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 41,
		"direScore": 51,
		"start": 1798549425,
		"endedAt": 1798553509,
		"durationSec": 4084,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 6,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 1,
				"heroId": 2,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 2,
				"heroId": 20,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000183,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 42,
		"direScore": 16,
		"start": 1798549130,
		"endedAt": 1798552063,
		"durationSec": 2933,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 1,
				"heroId": 73,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 95,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 39,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000182,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 33,
		"direScore": 12,
		"start": 1798548364,
		"endedAt": 1798550732,
		"durationSec": 2368,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 1,
				"heroId": 103,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 1,
				"heroId": 76,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 95,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 2,
				"heroId": 23,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000181,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 27,
		"direScore": 12,
		"start": 1798547839,
		"endedAt": 1798550365,
		"durationSec": 2526,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 71,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 95,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 39,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000180,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 42,
		"direScore": 29,
		"start": 1798547708,
		"endedAt": 1798551127,
		"durationSec": 3419,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 1,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 101,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000179,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 39,
		"direScore": 17,
		"start": 1798546659,
		"endedAt": 1798549361,
		"durationSec": 2702,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 53,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 2,
				"heroId": 105,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 94,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 62,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000178,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 28,
		"direScore": 51,
		"start": 1798546475,
		"endedAt": 1798550228,
		"durationSec": 3753,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 1,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 40,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 2,
				"heroId": 96,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000177,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 40,
		"direScore": 14,
		"start": 1798545978,
		"endedAt": 1798548903,
		"durationSec": 2925,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 8,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 95,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 40,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 2,
				"heroId": 34,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000176,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 10,
		"direScore": 26,
		"start": 1798545208,
		"endedAt": 1798547482,
		"durationSec": 2274,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 37,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 1,
				"heroId": 15,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 95,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 47,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 87,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000175,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 31,
		"direScore": 53,
		"start": 1798544978,
		"endedAt": 1798549239,
		"durationSec": 4261,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 58,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 94,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 1,
				"heroId": 83,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 2,
				"heroId": 6,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000174,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 8,
		"direScore": 29,
		"start": 1798544175,
		"endedAt": 1798546479,
		"durationSec": 2304,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 16,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 63,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 8,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000173,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 44,
		"direScore": 37,
		"start": 1798544168,
		"endedAt": 1798548128,
		"durationSec": 3960,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 1,
				"heroId": 20,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 2,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 125,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000172,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 35,
		"direScore": 20,
		"start": 1798543074,
		"endedAt": 1798546254,
		"durationSec": 3180,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 71,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000170,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 37,
		"direScore": 18,
		"start": 1798542554,
		"endedAt": 1798545722,
		"durationSec": 3168,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 122,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 1,
				"heroId": 40,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 50,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 61,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000171,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 27,
		"direScore": 4,
		"start": 1798542505,
		"endedAt": 1798544832,
		"durationSec": 2327,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 46,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 1,
				"heroId": 95,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": 5,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 96,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 39,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000169,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 38,
		"direScore": 20,
		"start": 1798542058,
		"endedAt": 1798545045,
		"durationSec": 2987,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 1,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 63,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 104,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 91,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000168,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 8,
		"direScore": 23,
		"start": 1798541756,
		"endedAt": 1798543751,
		"durationSec": 1995,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 1,
				"heroId": 96,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 1,
				"heroId": 48,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 80,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000167,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 43,
		"direScore": 32,
		"start": 1798541516,
		"endedAt": 1798545783,
		"durationSec": 4267,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"side": 1,
				"heroId": 68,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 76,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 126,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 70,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000166,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 26,
		"direScore": 39,
		"start": 1798540283,
		"endedAt": 1798543782,
		"durationSec": 3499,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 37,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 48,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000165,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 23,
		"direScore": 6,
		"start": 1798540225,
		"endedAt": 1798542308,
		"durationSec": 2083,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 37,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 40,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 2,
				"heroId": 66,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000164,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 47,
		"direScore": 22,
		"start": 1798538988,
		"endedAt": 1798542232,
		"durationSec": 3244,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 75,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 1,
				"heroId": 40,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 72,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199118948427",
				"name": "小一",
				"role": "student",
				"side": 1,
				"heroId": 85,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 96,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 71,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000163,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 26,
		"direScore": 16,
		"start": 1798538797,
		"endedAt": 1798541289,
		"durationSec": 2492,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 1,
				"heroId": 57,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 1,
				"heroId": 54,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 70,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 76,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 2,
				"heroId": 8,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000162,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 37,
		"direScore": 18,
		"start": 1798538248,
		"endedAt": 1798541806,
		"durationSec": 3558,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 63,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 24,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 39,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 69,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000161,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 32,
		"direScore": 12,
		"start": 1798538238,
		"endedAt": 1798541532,
		"durationSec": 3294,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 125,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 122,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"side": 2,
				"heroId": 119,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000160,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 10,
		"direScore": 33,
		"start": 1798537730,
		"endedAt": 1798540078,
		"durationSec": 2348,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 31,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 61,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000159,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 39,
		"direScore": 28,
		"start": 1798536162,
		"endedAt": 1798540002,
		"durationSec": 3840,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 24,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 1,
				"heroId": 96,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 123,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000158,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 8,
		"direScore": 29,
		"start": 1798536061,
		"endedAt": 1798538472,
		"durationSec": 2411,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 122,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199118948427",
				"name": "小一",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 43,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 36,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000157,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 9,
		"direScore": 43,
		"start": 1798535966,
		"endedAt": 1798538743,
		"durationSec": 2777,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 36,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 85,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000156,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 42,
		"direScore": 42,
		"start": 1798534571,
		"endedAt": 1798538110,
		"durationSec": 3539,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 39,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 101,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 3,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000155,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 28,
		"direScore": 25,
		"start": 1798534421,
		"endedAt": 1798537929,
		"durationSec": 3508,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 1,
				"heroId": 91,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 86,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 28,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 2,
				"heroId": 48,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 34,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000154,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 31,
		"direScore": 14,
		"start": 1798533423,
		"endedAt": 1798535816,
		"durationSec": 2393,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 97,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 20,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"side": 1,
				"heroId": 85,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199118948427",
				"name": "小一",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 80,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 23,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000153,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 32,
		"direScore": 14,
		"start": 1798533199,
		"endedAt": 1798535877,
		"durationSec": 2678,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 20,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 3,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000152,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 40,
		"direScore": 34,
		"start": 1798532094,
		"endedAt": 1798535937,
		"durationSec": 3843,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 1,
				"heroId": 96,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 0,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 106,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000151,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 41,
		"direScore": 38,
		"start": 1798531959,
		"endedAt": 1798536359,
		"durationSec": 4400,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 116,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 1,
				"heroId": 85,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 66,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 2,
				"heroId": 68,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000150,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 29,
		"direScore": 15,
		"start": 1798531384,
		"endedAt": 1798534431,
		"durationSec": 3047,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 34,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 61,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 24,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 98,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000148,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 37,
		"direScore": 17,
		"start": 1798531074,
		"endedAt": 1798534431,
		"durationSec": 3357,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 4,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 1,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 70,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156492315",
				"name": "马飞飞",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 33,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 93,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000149,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 11,
		"direScore": 36,
		"start": 1798531073,
		"endedAt": 1798533284,
		"durationSec": 2211,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 96,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 123,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 22,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000147,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 46,
		"direScore": 29,
		"start": 1798529781,
		"endedAt": 1798532983,
		"durationSec": 3202,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 91,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 54,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 116,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199118948427",
				"name": "小一",
				"role": "student",
				"side": 2,
				"heroId": 3,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000146,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 37,
		"direScore": 27,
		"start": 1798528763,
		"endedAt": 1798531835,
		"durationSec": 3072,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 109,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 95,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000145,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 28,
		"direScore": 11,
		"start": 1798528727,
		"endedAt": 1798530931,
		"durationSec": 2204,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 96,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"side": 2,
				"heroId": 94,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000144,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 36,
		"direScore": 18,
		"start": 1798528663,
		"endedAt": 1798531896,
		"durationSec": 3233,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 68,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 2,
				"heroId": 50,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 98,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000143,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 36,
		"direScore": 12,
		"start": 1798528417,
		"endedAt": 1798531112,
		"durationSec": 2695,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 75,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 85,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 2,
				"heroId": 36,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 2,
				"heroId": 93,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000142,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 13,
		"direScore": 26,
		"start": 1798528082,
		"endedAt": 1798530991,
		"durationSec": 2909,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 15,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 104,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 123,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000141,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 31,
		"direScore": 38,
		"start": 1798526246,
		"endedAt": 1798529605,
		"durationSec": 3359,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 23,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 83,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 126,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 2,
				"heroId": 50,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 94,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000140,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 14,
		"direScore": 31,
		"start": 1798525930,
		"endedAt": 1798528215,
		"durationSec": 2285,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 98,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 2,
				"heroId": 91,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 35,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000139,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 10,
		"direScore": 24,
		"start": 1798525746,
		"endedAt": 1798528577,
		"durationSec": 2831,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 1,
				"heroId": 42,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 1,
				"heroId": 48,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 2,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000138,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 34,
		"direScore": 24,
		"start": 1798525652,
		"endedAt": 1798528577,
		"durationSec": 2925,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 63,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 93,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 107,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 2,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000137,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 24,
		"direScore": 13,
		"start": 1798525574,
		"endedAt": 1798527853,
		"durationSec": 2279,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 36,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 1,
				"heroId": 57,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 125,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 2,
				"heroId": 71,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199118948427",
				"name": "小一",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 113,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000136,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 31,
		"direScore": 47,
		"start": 1798524698,
		"endedAt": 1798527612,
		"durationSec": 2914,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 1,
				"heroId": 27,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 104,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 54,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 98,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 3,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000135,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 10,
		"direScore": 24,
		"start": 1798523556,
		"endedAt": 1798525963,
		"durationSec": 2407,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 20,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 7,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 35,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 46,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000134,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 35,
		"direScore": 14,
		"start": 1798522777,
		"endedAt": 1798525479,
		"durationSec": 2702,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 109,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 2,
				"heroId": 75,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 11,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000133,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 43,
		"direScore": 13,
		"start": 1798522664,
		"endedAt": 1798525479,
		"durationSec": 2815,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 84,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 61,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 18,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 69,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000132,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 37,
		"direScore": 18,
		"start": 1798522205,
		"endedAt": 1798525601,
		"durationSec": 3396,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 87,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 85,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000131,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 47,
		"direScore": 18,
		"start": 1798521747,
		"endedAt": 1798524334,
		"durationSec": 2587,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 122,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 2,
				"heroId": 93,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 104,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000130,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 4,
		"direScore": 30,
		"start": 1798520443,
		"endedAt": 1798522344,
		"durationSec": 1901,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 37,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 2,
				"heroId": 54,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000128,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 27,
		"direScore": 8,
		"start": 1798520211,
		"endedAt": 1798522585,
		"durationSec": 2374,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 72,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 2,
				"heroId": 78,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 2,
				"heroId": 119,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000129,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 31,
		"direScore": 23,
		"start": 1798520171,
		"endedAt": 1798523368,
		"durationSec": 3197,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 12,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 119,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 35,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000127,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 12,
		"direScore": 29,
		"start": 1798518907,
		"endedAt": 1798522102,
		"durationSec": 3195,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 1,
				"heroId": 39,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 1,
				"heroId": 119,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 7,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000126,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 22,
		"direScore": 33,
		"start": 1798518728,
		"endedAt": 1798521618,
		"durationSec": 2890,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"side": 1,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 86,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 33,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 69,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156492315",
				"name": "马飞飞",
				"role": "student",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000124,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 6,
		"direScore": 21,
		"start": 1798517355,
		"endedAt": 1798520051,
		"durationSec": 2696,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 1,
				"heroId": 15,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 91,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000123,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 27,
		"direScore": 7,
		"start": 1798516570,
		"endedAt": 1798518647,
		"durationSec": 2077,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 24,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 36,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 16,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000122,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 39,
		"direScore": 60,
		"start": 1798516015,
		"endedAt": 1798519991,
		"durationSec": 3976,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 1,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000121,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 17,
		"direScore": 37,
		"start": 1798513092,
		"endedAt": 1798515811,
		"durationSec": 2719,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 7,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 98,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 101,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000120,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 17,
		"direScore": 38,
		"start": 1798512659,
		"endedAt": 1798516357,
		"durationSec": 3698,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 52,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 61,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000119,
		"day": "2026-12-29",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 24,
		"direScore": 20,
		"start": 1798509983,
		"endedAt": 1798512857,
		"durationSec": 2874,
		"levelLabel": "",
		"slots": null,
		"note": "",
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 47,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 80,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 96,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 69,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 85,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000289,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 32,
		"direScore": 38,
		"start": 1798645870,
		"endedAt": 1798649403,
		"durationSec": 3533,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 40,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 41,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000288,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 32,
		"direScore": 14,
		"start": 1798645002,
		"endedAt": 1798648013,
		"durationSec": 3011,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 76,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 7,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 2,
				"heroId": 27,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198425402901",
				"name": "洛宝",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000287,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 25,
		"direScore": 31,
		"start": 1798644380,
		"endedAt": 1798648073,
		"durationSec": 3693,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 1,
				"heroId": 8,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 2,
				"heroId": 40,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000286,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 32,
		"direScore": 30,
		"start": 1798643766,
		"endedAt": 1798647186,
		"durationSec": 3420,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 71,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 72,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 101,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 2,
				"heroId": 27,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 2,
				"heroId": 62,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000285,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 31,
		"direScore": 12,
		"start": 1798643360,
		"endedAt": 1798646170,
		"durationSec": 2810,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 122,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 1,
				"heroId": 20,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 77,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000284,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 30,
		"direScore": 10,
		"start": 1798643015,
		"endedAt": 1798645666,
		"durationSec": 2651,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 125,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 75,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000283,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 59,
		"direScore": 40,
		"start": 1798642835,
		"endedAt": 1798648194,
		"durationSec": 5359,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 63,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 1,
				"heroId": 67,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 105,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 53,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 69,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000282,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 37,
		"direScore": 25,
		"start": 1798641780,
		"endedAt": 1798644844,
		"durationSec": 3064,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 54,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 85,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 26,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000281,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 24,
		"direScore": 13,
		"start": 1798641059,
		"endedAt": 1798643541,
		"durationSec": 2482,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 1,
				"heroId": 46,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 71,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000280,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 12,
		"direScore": 31,
		"start": 1798641021,
		"endedAt": 1798644136,
		"durationSec": 3115,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 1,
				"heroId": 37,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 46,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 63,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 2,
				"heroId": 48,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000279,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 14,
		"direScore": 29,
		"start": 1798640645,
		"endedAt": 1798643358,
		"durationSec": 2713,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 37,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 1,
				"heroId": 22,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 1,
				"heroId": 86,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 48,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": 63,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 2,
				"heroId": 82,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000278,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 17,
		"direScore": 43,
		"start": 1798639659,
		"endedAt": 1798642869,
		"durationSec": 3210,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 1,
				"heroId": 12,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 1,
				"heroId": 46,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 73,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"side": 2,
				"heroId": 96,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 122,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000277,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 10,
		"direScore": 25,
		"start": 1798637994,
		"endedAt": 1798640778,
		"durationSec": 2784,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 1,
				"heroId": 47,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 112,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 97,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 34,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000276,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 33,
		"direScore": 12,
		"start": 1798637518,
		"endedAt": 1798640358,
		"durationSec": 2840,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 24,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 2,
				"heroId": 8,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000275,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 33,
		"direScore": 34,
		"start": 1798637261,
		"endedAt": 1798642564,
		"durationSec": 5303,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 122,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 71,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 2,
				"heroId": 57,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 73,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000274,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 49,
		"direScore": 56,
		"start": 1798637132,
		"endedAt": 1798641616,
		"durationSec": 4484,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 39,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 2,
				"heroId": 50,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000273,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 40,
		"direScore": 39,
		"start": 1798637021,
		"endedAt": 1798640915,
		"durationSec": 3894,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 24,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 123,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 2,
				"heroId": 5,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 2,
				"heroId": 68,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000272,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 14,
		"direScore": 48,
		"start": 1798636577,
		"endedAt": 1798639500,
		"durationSec": 2923,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 66,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 96,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000271,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 23,
		"direScore": 35,
		"start": 1798636232,
		"endedAt": 1798639820,
		"durationSec": 3588,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 93,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 71,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 40,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000270,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 39,
		"direScore": 25,
		"start": 1798634580,
		"endedAt": 1798637822,
		"durationSec": 3242,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 15,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 20,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 97,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000269,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 25,
		"direScore": 31,
		"start": 1798634369,
		"endedAt": 1798637258,
		"durationSec": 2889,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 8,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 2,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 86,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 2,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 46,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000268,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 38,
		"direScore": 20,
		"start": 1798633966,
		"endedAt": 1798636801,
		"durationSec": 2835,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 8,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 66,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 50,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 2,
				"heroId": 85,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000267,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 10,
		"direScore": 33,
		"start": 1798633923,
		"endedAt": 1798636377,
		"durationSec": 2454,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 1,
				"heroId": 116,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 2,
				"heroId": 24,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 75,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000266,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 48,
		"direScore": 29,
		"start": 1798633696,
		"endedAt": 1798636801,
		"durationSec": 3105,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 115,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 1,
				"heroId": 40,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 1,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 2,
				"heroId": 37,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000265,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 26,
		"direScore": 10,
		"start": 1798633521,
		"endedAt": 1798635996,
		"durationSec": 2475,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 63,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 82,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 6,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 91,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 2,
				"heroId": 107,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000264,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 16,
		"direScore": 29,
		"start": 1798633319,
		"endedAt": 1798637014,
		"durationSec": 3695,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 74,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 2,
				"heroId": 63,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000263,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 11,
		"direScore": 32,
		"start": 1798631581,
		"endedAt": 1798633636,
		"durationSec": 2055,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 87,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 70,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 18,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": 91,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000262,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 30,
		"direScore": 19,
		"start": 1798631107,
		"endedAt": 1798634294,
		"durationSec": 3187,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 71,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 2,
				"heroId": 94,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000261,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 28,
		"direScore": 23,
		"start": 1798630700,
		"endedAt": 1798633745,
		"durationSec": 3045,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 16,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 66,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 24,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 119,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000260,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 42,
		"direScore": 17,
		"start": 1798630523,
		"endedAt": 1798633344,
		"durationSec": 2821,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 1,
				"heroId": 6,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 1,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 1,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 94,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000259,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 33,
		"direScore": 19,
		"start": 1798630384,
		"endedAt": 1798633590,
		"durationSec": 3206,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 7,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 1,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 46,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 95,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000258,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 41,
		"direScore": 24,
		"start": 1798630197,
		"endedAt": 1798633481,
		"durationSec": 3284,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 2,
				"heroId": 27,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 71,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 2,
				"heroId": 85,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000256,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 42,
		"direScore": 17,
		"start": 1798629659,
		"endedAt": 1798632856,
		"durationSec": 3197,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 39,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000255,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 28,
		"direScore": 6,
		"start": 1798628518,
		"endedAt": 1798631244,
		"durationSec": 2726,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 12,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 1,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 35,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 24,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 2,
				"heroId": 116,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 54,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000254,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 32,
		"direScore": 11,
		"start": 1798628378,
		"endedAt": 1798630908,
		"durationSec": 2530,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 109,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 1,
				"heroId": 45,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 2,
				"heroId": 95,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 119,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000253,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 33,
		"direScore": 11,
		"start": 1798627611,
		"endedAt": 1798630101,
		"durationSec": 2490,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 43,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 1,
				"heroId": 68,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 54,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 97,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000252,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 43,
		"direScore": 21,
		"start": 1798627479,
		"endedAt": 1798630314,
		"durationSec": 2835,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 1,
				"heroId": 12,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 40,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000251,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 14,
		"direScore": 30,
		"start": 1798626459,
		"endedAt": 1798629370,
		"durationSec": 2911,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 33,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 95,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 93,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 2,
				"heroId": 74,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 86,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000250,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 34,
		"direScore": 36,
		"start": 1798625980,
		"endedAt": 1798629720,
		"durationSec": 3740,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 1,
				"heroId": 125,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 2,
				"heroId": 39,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 76,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000249,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 16,
		"direScore": 30,
		"start": 1798625577,
		"endedAt": 1798628215,
		"durationSec": 2638,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 47,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 1,
				"heroId": 105,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 27,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 40,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000248,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 48,
		"direScore": 20,
		"start": 1798625431,
		"endedAt": 1798628322,
		"durationSec": 2891,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 63,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"side": 2,
				"heroId": 39,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 33,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 82,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000247,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 33,
		"direScore": 11,
		"start": 1798624634,
		"endedAt": 1798627362,
		"durationSec": 2728,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 52,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 88,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 20,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 1,
				"heroId": 95,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000246,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 21,
		"direScore": 15,
		"start": 1798623109,
		"endedAt": 1798626221,
		"durationSec": 3112,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 42,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 3,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 84,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 77,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 71,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000245,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 30,
		"direScore": 18,
		"start": 1798622769,
		"endedAt": 1798625563,
		"durationSec": 2794,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 71,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 102,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 8,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 40,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 2,
				"heroId": 28,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000244,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 29,
		"direScore": 41,
		"start": 1798621826,
		"endedAt": 1798625228,
		"durationSec": 3402,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 1,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 2,
				"heroId": 50,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 54,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000243,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 11,
		"direScore": 36,
		"start": 1798621778,
		"endedAt": 1798624490,
		"durationSec": 2712,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 1,
				"heroId": 72,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 93,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 3,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 73,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 60,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000242,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 37,
		"direScore": 41,
		"start": 1798621729,
		"endedAt": 1798627301,
		"durationSec": 5572,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 35,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 82,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 54,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000241,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 21,
		"direScore": 32,
		"start": 1798620539,
		"endedAt": 1798624185,
		"durationSec": 3646,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 6,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 2,
				"heroId": 8,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000239,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 32,
		"direScore": 19,
		"start": 1798619205,
		"endedAt": 1798622567,
		"durationSec": 3362,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 45,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 39,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 83,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000240,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 31,
		"direScore": 30,
		"start": 1798619085,
		"endedAt": 1798622704,
		"durationSec": 3619,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 1,
				"heroId": 16,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 48,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 92,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000238,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 24,
		"direScore": 30,
		"start": 1798618313,
		"endedAt": 1798621682,
		"durationSec": 3369,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 20,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": 47,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 2,
				"heroId": 86,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 2,
				"heroId": 48,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000237,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 30,
		"direScore": 37,
		"start": 1798618248,
		"endedAt": 1798621485,
		"durationSec": 3237,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 1,
				"heroId": 57,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 2,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 73,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000236,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 20,
		"direScore": 36,
		"start": 1798617068,
		"endedAt": 1798620355,
		"durationSec": 3287,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 95,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 35,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 76,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000235,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 53,
		"direScore": 45,
		"start": 1798616193,
		"endedAt": 1798621026,
		"durationSec": 4833,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 59,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 2,
				"heroId": 17,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000234,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 53,
		"direScore": 16,
		"start": 1798615782,
		"endedAt": 1798618906,
		"durationSec": 3124,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 74,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 65,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 97,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000232,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 17,
		"direScore": 35,
		"start": 1798615195,
		"endedAt": 1798618052,
		"durationSec": 2857,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 8,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 1,
				"heroId": 76,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 73,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000230,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 22,
		"direScore": 33,
		"start": 1798615022,
		"endedAt": 1798617945,
		"durationSec": 2923,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 37,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 1,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000231,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 33,
		"direScore": 16,
		"start": 1798614973,
		"endedAt": 1798617519,
		"durationSec": 2546,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 96,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 110,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 17,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 112,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000229,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 36,
		"direScore": 38,
		"start": 1798613395,
		"endedAt": 1798616706,
		"durationSec": 3311,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 7,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 86,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 80,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 76,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000228,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 12,
		"direScore": 36,
		"start": 1798613376,
		"endedAt": 1798615532,
		"durationSec": 2156,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 7,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 95,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 1,
				"heroId": 83,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 1,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 125,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000227,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 47,
		"direScore": 17,
		"start": 1798612761,
		"endedAt": 1798615963,
		"durationSec": 3202,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 1,
				"heroId": 54,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 1,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 46,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 72,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 82,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000226,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 32,
		"direScore": 4,
		"start": 1798612254,
		"endedAt": 1798614802,
		"durationSec": 2548,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 37,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 18,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 75,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 122,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 109,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000225,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 46,
		"direScore": 13,
		"start": 1798612202,
		"endedAt": 1798614771,
		"durationSec": 2569,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 95,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 2,
				"heroId": 91,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 76,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000224,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 38,
		"direScore": 30,
		"start": 1798609787,
		"endedAt": 1798613010,
		"durationSec": 3223,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 86,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 94,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 20,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 69,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000223,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 40,
		"direScore": 25,
		"start": 1798609419,
		"endedAt": 1798612592,
		"durationSec": 3173,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 123,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 2,
				"heroId": 65,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000222,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 24,
		"direScore": 26,
		"start": 1798609154,
		"endedAt": 1798612541,
		"durationSec": 3387,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 1,
				"heroId": 105,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 20,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 1,
				"heroId": 2,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 2,
				"heroId": 71,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000221,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 12,
		"direScore": 24,
		"start": 1798608827,
		"endedAt": 1798611973,
		"durationSec": 3146,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 1,
				"heroId": 50,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 111,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 23,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 52,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 2,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000220,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 34,
		"direScore": 14,
		"start": 1798606738,
		"endedAt": 1798609131,
		"durationSec": 2393,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 87,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 46,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 98,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 2,
				"heroId": 38,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000219,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 24,
		"direScore": 16,
		"start": 1798605601,
		"endedAt": 1798608522,
		"durationSec": 2921,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 47,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 1,
				"heroId": 8,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 76,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 2,
				"heroId": 48,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000218,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 34,
		"direScore": 41,
		"start": 1798604361,
		"endedAt": 1798608689,
		"durationSec": 4328,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 1,
				"heroId": 8,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 1,
				"heroId": 108,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 1,
				"heroId": 85,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 2,
				"heroId": 71,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 2,
				"heroId": 70,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000217,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 40,
		"direScore": 18,
		"start": 1798602824,
		"endedAt": 1798605384,
		"durationSec": 2560,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 86,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 7,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 2,
				"heroId": 45,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 69,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000216,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 34,
		"direScore": 22,
		"start": 1798600660,
		"endedAt": 1798604150,
		"durationSec": 3490,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 71,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"side": 1,
				"heroId": 94,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 18,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 2,
				"heroId": 109,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 28,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000215,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 38,
		"direScore": 20,
		"start": 1798574957,
		"endedAt": 1798578573,
		"durationSec": 3616,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 7,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000214,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 31,
		"direScore": 32,
		"start": 1798570502,
		"endedAt": 1798574785,
		"durationSec": 4283,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 42,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 41,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 2,
				"heroId": 15,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 23,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000213,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 31,
		"direScore": 37,
		"start": 1798568828,
		"endedAt": 1798572064,
		"durationSec": 3236,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 1,
				"heroId": 20,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 63,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 107,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 8,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 2,
				"heroId": 103,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198346145629",
				"name": "叶知秋",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000212,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 19,
		"direScore": 16,
		"start": 1798567315,
		"endedAt": 1798570317,
		"durationSec": 3002,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 1,
				"heroId": 7,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 1,
				"heroId": 20,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 2,
				"heroId": 71,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198423101682",
				"name": "小300",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000211,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 17,
		"direScore": 30,
		"start": 1798565878,
		"endedAt": 1798569051,
		"durationSec": 3173,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 12,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 2,
				"heroId": 93,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 120,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000210,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 12,
		"direScore": 20,
		"start": 1798565340,
		"endedAt": 1798568145,
		"durationSec": 2805,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 1,
				"heroId": 6,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": 55,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 119,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 1,
				"heroId": 62,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 71,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 2,
				"heroId": 37,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198346145629",
				"name": "叶知秋",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 122,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000209,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 40,
		"direScore": 27,
		"start": 1798564933,
		"endedAt": 1798568750,
		"durationSec": 3817,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 1,
				"heroId": 94,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 85,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 47,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000208,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 17,
		"direScore": 46,
		"start": 1798564100,
		"endedAt": 1798567179,
		"durationSec": 3079,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 1,
				"heroId": 20,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 1,
				"heroId": 16,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 1,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 2,
				"heroId": 74,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000207,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 34,
		"direScore": 24,
		"start": 1798562337,
		"endedAt": 1798565115,
		"durationSec": 2778,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198346145629",
				"name": "叶知秋",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 94,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 2,
				"heroId": 119,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000206,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 10,
		"direScore": 18,
		"start": 1798561901,
		"endedAt": 1798563972,
		"durationSec": 2071,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 106,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 54,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 2,
				"heroId": 71,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000205,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 56,
		"direScore": 43,
		"start": 1798561694,
		"endedAt": 1798565658,
		"durationSec": 3964,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 1,
				"heroId": 116,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 1,
				"heroId": 27,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 1,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 2,
				"heroId": 39,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198423101682",
				"name": "小300",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000204,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 60,
		"direScore": 27,
		"start": 1798561421,
		"endedAt": 1798564803,
		"durationSec": 3382,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 91,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 27,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 7,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 66,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 31,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 2,
				"heroId": 62,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000203,
		"day": "2026-12-30",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 19,
		"direScore": 30,
		"start": 1798560034,
		"endedAt": 1798563844,
		"durationSec": 3810,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 72,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": 101,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 7,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000316,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 10,
		"direScore": 24,
		"start": 1798701452,
		"endedAt": 1798703958,
		"durationSec": 2506,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"side": 1,
				"heroId": 42,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 2,
				"heroId": 39,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 35,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000315,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 26,
		"direScore": 14,
		"start": 1798700872,
		"endedAt": 1798703562,
		"durationSec": 2690,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 39,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"side": 2,
				"heroId": 55,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 2,
				"heroId": 97,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000314,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 19,
		"direScore": 27,
		"start": 1798698967,
		"endedAt": 1798701793,
		"durationSec": 2826,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 34,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 84,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 28,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 52,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000313,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 47,
		"direScore": 28,
		"start": 1798698210,
		"endedAt": 1798702425,
		"durationSec": 4215,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 2,
				"heroId": 47,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 95,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 62,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000312,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 17,
		"direScore": 27,
		"start": 1798697651,
		"endedAt": 1798700664,
		"durationSec": 3013,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"side": 1,
				"heroId": 87,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 23,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 76,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000311,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 36,
		"direScore": 30,
		"start": 1798697615,
		"endedAt": 1798701152,
		"durationSec": 3537,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 1,
				"heroId": 22,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 66,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 39,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 2,
				"heroId": 37,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 101,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 48,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000310,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 20,
		"direScore": 33,
		"start": 1798694880,
		"endedAt": 1798698454,
		"durationSec": 3574,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 96,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"side": 1,
				"heroId": 86,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 122,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 2,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 112,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000309,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 32,
		"direScore": 25,
		"start": 1798694472,
		"endedAt": 1798697432,
		"durationSec": 2960,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 20,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 2,
				"heroId": 122,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 95,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000308,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 39,
		"direScore": 31,
		"start": 1798693539,
		"endedAt": 1798697294,
		"durationSec": 3755,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"side": 2,
				"heroId": 66,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 12,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000307,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 12,
		"direScore": 21,
		"start": 1798691974,
		"endedAt": 1798694607,
		"durationSec": 2633,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 116,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 33,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 123,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000306,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 12,
		"direScore": 33,
		"start": 1798690490,
		"endedAt": 1798693351,
		"durationSec": 2861,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 20,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 7,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 60,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 2,
				"heroId": 15,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000305,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 45,
		"direScore": 22,
		"start": 1798687192,
		"endedAt": 1798690321,
		"durationSec": 3129,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 54,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 1,
				"heroId": 37,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 2,
				"heroId": 27,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000304,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 32,
		"direScore": 22,
		"start": 1798658849,
		"endedAt": 1798663372,
		"durationSec": 4523,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 1,
				"heroId": 54,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 115,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 28,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198346145629",
				"name": "叶知秋",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 1,
				"heroId": 18,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 2,
				"heroId": 19,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 96,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000303,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 54,
		"direScore": 36,
		"start": 1798656816,
		"endedAt": 1798661745,
		"durationSec": 4929,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 1,
				"heroId": 66,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 1,
				"heroId": 40,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 67,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 1,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 95,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 113,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000302,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 52,
		"direScore": 38,
		"start": 1798655909,
		"endedAt": 1798662709,
		"durationSec": 6800,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 72,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 126,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 17,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 2,
				"heroId": 54,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 2,
				"heroId": 114,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 111,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000301,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 28,
		"direScore": 16,
		"start": 1798653892,
		"endedAt": 1798656496,
		"durationSec": 2604,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 1,
				"heroId": 63,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 2,
				"heroId": 74,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 2,
				"heroId": 39,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"side": 2,
				"heroId": 27,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000300,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 29,
		"direScore": 48,
		"start": 1798653640,
		"endedAt": 1798658546,
		"durationSec": 4906,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 45,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198346145629",
				"name": "叶知秋",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 63,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 58,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 2,
				"heroId": 62,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000299,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 24,
		"direScore": 4,
		"start": 1798653029,
		"endedAt": 1798655263,
		"durationSec": 2234,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 93,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 7,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 2,
				"heroId": 75,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 2,
				"heroId": 24,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198425402901",
				"name": "洛宝",
				"role": "student",
				"side": 2,
				"heroId": 67,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 26,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000298,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 26,
		"direScore": 45,
		"start": 1798652478,
		"endedAt": 1798655806,
		"durationSec": 3328,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 21,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 1,
				"heroId": 112,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 1,
				"heroId": 27,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 99,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 2,
				"heroId": 116,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 71,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000297,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 34,
		"direScore": 12,
		"start": 1798650992,
		"endedAt": 1798653694,
		"durationSec": 2702,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 1,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 1,
				"heroId": 42,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 2,
				"heroId": 85,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000296,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 16,
		"direScore": 33,
		"start": 1798650074,
		"endedAt": 1798653393,
		"durationSec": 3319,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 1,
				"heroId": 47,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 95,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 40,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 5,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 2,
				"heroId": 24,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 2,
				"heroId": 39,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000295,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 23,
		"direScore": 10,
		"start": 1798649996,
		"endedAt": 1798652428,
		"durationSec": 2432,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 1,
				"heroId": 24,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 36,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 2,
				"heroId": 96,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"side": 2,
				"heroId": 56,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"side": 2,
				"heroId": 48,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000294,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 29,
		"direScore": 14,
		"start": 1798649627,
		"endedAt": 1798652790,
		"durationSec": 3163,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": 19,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 34,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"side": 1,
				"heroId": 77,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"side": 1,
				"heroId": 30,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 2,
				"heroId": 37,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": 40,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"side": 2,
				"heroId": 96,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"side": 2,
				"heroId": 35,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000293,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 22,
		"direScore": 21,
		"start": 1798648412,
		"endedAt": 1798652187,
		"durationSec": 3775,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 117,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 21,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": 26,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"side": 2,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": 55,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198425402901",
				"name": "洛宝",
				"role": "student",
				"side": 2,
				"heroId": 4,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 47,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000292,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 1,
		"radiantScore": 23,
		"direScore": 10,
		"start": 1798648217,
		"endedAt": 1798650670,
		"durationSec": 2453,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": 15,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 12,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"side": 2,
				"heroId": 19,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 23,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"side": 2,
				"heroId": 5,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"side": 2,
				"heroId": 28,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 84,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			}
		]
	},
	{
		"id": 8600000291,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 15,
		"direScore": 23,
		"start": 1798647348,
		"endedAt": 1798649885,
		"durationSec": 2537,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 1,
				"heroId": 112,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 1,
				"heroId": 82,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"side": 1,
				"heroId": 124,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"side": 2,
				"heroId": 21,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 2,
				"heroId": 74,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"side": 2,
				"heroId": 99,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000290,
		"day": "2026-12-31",
		"status": "finished",
		"stage": "playing",
		"winner": 2,
		"radiantScore": 14,
		"direScore": 26,
		"start": 1798646455,
		"endedAt": 1798649765,
		"durationSec": 3310,
		"levelLabel": "双高导",
		"slots": [
			2,
			0,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"side": 1,
				"heroId": 6,
				"isCaptain": true,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"side": 1,
				"heroId": 91,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 1,
				"heroId": 100,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": 0,
				"delta": -1.5
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"side": 2,
				"heroId": 36,
				"isCaptain": true,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"side": 2,
				"heroId": 50,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"side": 2,
				"heroId": 63,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 2,
				"heroId": 85,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"side": 2,
				"heroId": 25,
				"isCaptain": false,
				"win": 1,
				"delta": 2
			}
		]
	},
	{
		"id": 8600000317,
		"day": "2026-12-31",
		"status": "live",
		"stage": "playing",
		"winner": null,
		"radiantScore": 16,
		"direScore": 12,
		"start": 1798701869,
		"endedAt": null,
		"durationSec": null,
		"levelLabel": "单高导",
		"slots": [
			1,
			0,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"side": 1,
				"heroId": 20,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"side": 1,
				"heroId": 29,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"side": 1,
				"heroId": 115,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"side": 1,
				"heroId": 61,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"side": 2,
				"heroId": 63,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"side": 2,
				"heroId": 108,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"side": 2,
				"heroId": 117,
				"isCaptain": false,
				"win": null,
				"delta": null
			}
		]
	},
	{
		"id": 8600000318,
		"day": "2026-12-31",
		"status": "live",
		"stage": "playing",
		"winner": null,
		"radiantScore": 17,
		"direScore": 7,
		"start": 1798702213,
		"endedAt": null,
		"durationSec": null,
		"levelLabel": "单低导",
		"slots": [
			0,
			1,
			4
		],
		"note": "",
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"side": 1,
				"heroId": 91,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"side": 1,
				"heroId": 5,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"side": 1,
				"heroId": 55,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"side": 1,
				"heroId": 97,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"side": 1,
				"heroId": 25,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"side": 2,
				"heroId": 74,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"side": 2,
				"heroId": 29,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"side": 2,
				"heroId": 103,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"side": 2,
				"heroId": 85,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"side": 2,
				"heroId": 125,
				"isCaptain": false,
				"win": null,
				"delta": null
			}
		]
	},
	{
		"id": 8600000319,
		"day": "2026-12-31",
		"status": "live",
		"stage": "playing",
		"winner": null,
		"radiantScore": 3,
		"direScore": 3,
		"start": 1798702747,
		"endedAt": null,
		"durationSec": null,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"side": 1,
				"heroId": 37,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"side": 1,
				"heroId": 122,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"side": 1,
				"heroId": 108,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"side": 1,
				"heroId": 52,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"side": 1,
				"heroId": 4,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"side": 2,
				"heroId": 117,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"side": 2,
				"heroId": 124,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"side": 2,
				"heroId": 116,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"side": 2,
				"heroId": 115,
				"isCaptain": false,
				"win": null,
				"delta": null
			}
		]
	},
	{
		"id": 8600000320,
		"day": "2026-12-31",
		"status": "live",
		"stage": "starting",
		"winner": null,
		"radiantScore": null,
		"direScore": null,
		"start": 1798703785,
		"endedAt": null,
		"durationSec": null,
		"levelLabel": "双低导",
		"slots": [
			0,
			2,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"side": 1,
				"heroId": null,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"side": 1,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"side": 1,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"side": 1,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"side": 1,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"side": 2,
				"heroId": null,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			}
		]
	},
	{
		"id": 8600000321,
		"day": "2026-12-31",
		"status": "live",
		"stage": "joining",
		"winner": null,
		"radiantScore": null,
		"direScore": null,
		"start": 1798704175,
		"endedAt": null,
		"durationSec": null,
		"levelLabel": "高+低导",
		"slots": [
			1,
			1,
			3
		],
		"note": "",
		"players": [
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"side": 1,
				"heroId": null,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"side": 1,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"side": 1,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"side": 1,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"side": 1,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"side": 2,
				"heroId": null,
				"isCaptain": true,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"side": 2,
				"heroId": null,
				"isCaptain": false,
				"win": null,
				"delta": null
			}
		]
	}
];

export const CDEC_HEROES: readonly CdecHero[] = [
	{
		"heroId": 25,
		"name": "巫妖",
		"games": 110,
		"wins": 58,
		"losses": 52,
		"draws": 0,
		"rate": 52.7,
		"pickPlayers": 30,
		"rank": 1,
		"players": [
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"games": 10,
				"wins": 7,
				"losses": 3,
				"rate": 70
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"games": 9,
				"wins": 6,
				"losses": 3,
				"rate": 66.7
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"games": 9,
				"wins": 5,
				"losses": 4,
				"rate": 55.6
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"games": 8,
				"wins": 6,
				"losses": 2,
				"rate": 75
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"games": 7,
				"wins": 4,
				"losses": 3,
				"rate": 57.1
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"games": 6,
				"wins": 4,
				"losses": 2,
				"rate": 66.7
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"games": 6,
				"wins": 3,
				"losses": 3,
				"rate": 50
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"games": 6,
				"wins": 2,
				"losses": 4,
				"rate": 33.3
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198346145629",
				"name": "叶知秋",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198425402901",
				"name": "洛宝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "lich"
	},
	{
		"heroId": 29,
		"name": "巫医",
		"games": 105,
		"wins": 59,
		"losses": 46,
		"draws": 0,
		"rate": 56.2,
		"pickPlayers": 38,
		"rank": 2,
		"players": [
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"games": 8,
				"wins": 6,
				"losses": 2,
				"rate": 75
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 7,
				"wins": 6,
				"losses": 1,
				"rate": 85.7
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 7,
				"wins": 3,
				"losses": 4,
				"rate": 42.9
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"games": 6,
				"wins": 5,
				"losses": 1,
				"rate": 83.3
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"games": 6,
				"wins": 3,
				"losses": 3,
				"rate": 50
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 5,
				"wins": 0,
				"losses": 5,
				"rate": 0
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"games": 4,
				"wins": 4,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198423101682",
				"name": "小300",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198346145629",
				"name": "叶知秋",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "witch_doctor"
	},
	{
		"heroId": 115,
		"name": "天涯墨客",
		"games": 83,
		"wins": 45,
		"losses": 38,
		"draws": 0,
		"rate": 54.2,
		"pickPlayers": 37,
		"rank": 3,
		"players": [
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 6,
				"wins": 3,
				"losses": 3,
				"rate": 50
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 5,
				"wins": 4,
				"losses": 1,
				"rate": 80
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 5,
				"wins": 4,
				"losses": 1,
				"rate": 80
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 5,
				"wins": 1,
				"losses": 4,
				"rate": 20
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199118948427",
				"name": "小一",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "grimstroke"
	},
	{
		"heroId": 5,
		"name": "风行者",
		"games": 76,
		"wins": 33,
		"losses": 43,
		"draws": 0,
		"rate": 43.4,
		"pickPlayers": 37,
		"rank": 4,
		"players": [
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 8,
				"wins": 2,
				"losses": 6,
				"rate": 25
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 6,
				"wins": 2,
				"losses": 4,
				"rate": 33.3
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "windrunner"
	},
	{
		"heroId": 21,
		"name": "小小",
		"games": 69,
		"wins": 40,
		"losses": 29,
		"draws": 0,
		"rate": 58,
		"pickPlayers": 28,
		"rank": 5,
		"players": [
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 6,
				"wins": 4,
				"losses": 2,
				"rate": 66.7
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 6,
				"wins": 3,
				"losses": 3,
				"rate": 50
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 5,
				"wins": 4,
				"losses": 1,
				"rate": 80
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 4,
				"wins": 4,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "tiny"
	},
	{
		"heroId": 117,
		"name": "虚无之灵",
		"games": 66,
		"wins": 29,
		"losses": 37,
		"draws": 0,
		"rate": 43.9,
		"pickPlayers": 35,
		"rank": 6,
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 9,
				"wins": 5,
				"losses": 4,
				"rate": 55.6
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 5,
				"wins": 2,
				"losses": 3,
				"rate": 40
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "void_spirit"
	},
	{
		"heroId": 47,
		"name": "龙骑士",
		"games": 52,
		"wins": 19,
		"losses": 33,
		"draws": 0,
		"rate": 36.5,
		"pickPlayers": 30,
		"rank": 7,
		"players": [
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "dragon_knight"
	},
	{
		"heroId": 114,
		"name": "邪影芳灵",
		"games": 50,
		"wins": 22,
		"losses": 28,
		"draws": 0,
		"rate": 44,
		"pickPlayers": 19,
		"rank": 8,
		"players": [
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"games": 7,
				"wins": 4,
				"losses": 3,
				"rate": 57.1
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"games": 7,
				"wins": 3,
				"losses": 4,
				"rate": 42.9
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "dark_willow"
	},
	{
		"heroId": 19,
		"name": "沙王",
		"games": 49,
		"wins": 31,
		"losses": 18,
		"draws": 0,
		"rate": 63.3,
		"pickPlayers": 28,
		"rank": 9,
		"players": [
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 4,
				"wins": 4,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 4,
				"wins": 4,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "sand_king"
	},
	{
		"heroId": 12,
		"name": "撼地者",
		"games": 49,
		"wins": 27,
		"losses": 22,
		"draws": 0,
		"rate": 55.1,
		"pickPlayers": 22,
		"rank": 10,
		"players": [
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 6,
				"wins": 4,
				"losses": 2,
				"rate": 66.7
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "earthshaker"
	},
	{
		"heroId": 124,
		"name": "百戏大王",
		"games": 47,
		"wins": 26,
		"losses": 21,
		"draws": 0,
		"rate": 55.3,
		"pickPlayers": 19,
		"rank": 11,
		"players": [
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 8,
				"wins": 6,
				"losses": 2,
				"rate": 75
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"games": 7,
				"wins": 5,
				"losses": 2,
				"rate": 71.4
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 5,
				"wins": 4,
				"losses": 1,
				"rate": 80
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199118948427",
				"name": "小一",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198346145629",
				"name": "叶知秋",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "ringmaster"
	},
	{
		"heroId": 66,
		"name": "末日使者",
		"games": 42,
		"wins": 25,
		"losses": 17,
		"draws": 0,
		"rate": 59.5,
		"pickPlayers": 25,
		"rank": 12,
		"players": [
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"games": 4,
				"wins": 4,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "doom_bringer"
	},
	{
		"heroId": 100,
		"name": "亚巴顿",
		"games": 38,
		"wins": 22,
		"losses": 16,
		"draws": 0,
		"rate": 57.9,
		"pickPlayers": 23,
		"rank": 13,
		"players": [
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 6,
				"wins": 5,
				"losses": 1,
				"rate": 83.3
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "abaddon"
	},
	{
		"heroId": 112,
		"name": "齐天大圣",
		"games": 38,
		"wins": 17,
		"losses": 21,
		"draws": 0,
		"rate": 44.7,
		"pickPlayers": 21,
		"rank": 14,
		"players": [
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "monkey_king"
	},
	{
		"heroId": 36,
		"name": "兽王",
		"games": 36,
		"wins": 21,
		"losses": 15,
		"draws": 0,
		"rate": 58.3,
		"pickPlayers": 15,
		"rank": 15,
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 6,
				"wins": 5,
				"losses": 1,
				"rate": 83.3
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 5,
				"wins": 2,
				"losses": 3,
				"rate": 40
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "beastmaster"
	},
	{
		"heroId": 26,
		"name": "暗影萨满",
		"games": 34,
		"wins": 22,
		"losses": 12,
		"draws": 0,
		"rate": 64.7,
		"pickPlayers": 12,
		"rank": 16,
		"players": [
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 6,
				"wins": 4,
				"losses": 2,
				"rate": 66.7
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"games": 5,
				"wins": 4,
				"losses": 1,
				"rate": 80
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "shadow_shaman"
	},
	{
		"heroId": 4,
		"name": "水晶室女",
		"games": 34,
		"wins": 19,
		"losses": 15,
		"draws": 0,
		"rate": 55.9,
		"pickPlayers": 17,
		"rank": 17,
		"players": [
			{
				"id": "76561199031788100",
				"name": "B站_阿烟Ayann",
				"role": "student",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198425402901",
				"name": "洛宝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198116340418",
				"name": "弥海砂c",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199211346007",
				"name": "Vv是蔚蔚",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "crystal_maiden"
	},
	{
		"heroId": 37,
		"name": "痛苦女王",
		"games": 34,
		"wins": 14,
		"losses": 20,
		"draws": 0,
		"rate": 41.2,
		"pickPlayers": 18,
		"rank": 18,
		"players": [
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "queenofpain"
	},
	{
		"heroId": 55,
		"name": "全能骑士",
		"games": 31,
		"wins": 15,
		"losses": 16,
		"draws": 0,
		"rate": 48.4,
		"pickPlayers": 18,
		"rank": 19,
		"players": [
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 9,
				"wins": 5,
				"losses": 4,
				"rate": 55.6
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "omniknight"
	},
	{
		"heroId": 61,
		"name": "编织者",
		"games": 29,
		"wins": 12,
		"losses": 17,
		"draws": 0,
		"rate": 41.4,
		"pickPlayers": 13,
		"rank": 20,
		"players": [
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "weaver"
	},
	{
		"heroId": 63,
		"name": "蝙蝠骑士",
		"games": 27,
		"wins": 17,
		"losses": 10,
		"draws": 0,
		"rate": 63,
		"pickPlayers": 18,
		"rank": 21,
		"players": [
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 6,
				"wins": 5,
				"losses": 1,
				"rate": 83.3
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156492315",
				"name": "马飞飞",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "batrider"
	},
	{
		"heroId": 84,
		"name": "拉比克",
		"games": 26,
		"wins": 16,
		"losses": 10,
		"draws": 0,
		"rate": 61.5,
		"pickPlayers": 13,
		"rank": 22,
		"players": [
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 6,
				"wins": 3,
				"losses": 3,
				"rate": 50
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198180878770",
				"name": "张子豪",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "rubick"
	},
	{
		"heroId": 58,
		"name": "暗夜魔王",
		"games": 25,
		"wins": 14,
		"losses": 11,
		"draws": 0,
		"rate": 56,
		"pickPlayers": 14,
		"rank": 23,
		"players": [
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 5,
				"wins": 2,
				"losses": 3,
				"rate": 40
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156492315",
				"name": "马飞飞",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "night_stalker"
	},
	{
		"heroId": 52,
		"name": "噬魂鬼",
		"games": 25,
		"wins": 13,
		"losses": 12,
		"draws": 0,
		"rate": 52,
		"pickPlayers": 15,
		"rank": 24,
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "life_stealer"
	},
	{
		"heroId": 8,
		"name": "敌法师",
		"games": 24,
		"wins": 8,
		"losses": 16,
		"draws": 0,
		"rate": 33.3,
		"pickPlayers": 17,
		"rank": 25,
		"players": [
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "antimage"
	},
	{
		"heroId": 99,
		"name": "天怒法师",
		"games": 23,
		"wins": 12,
		"losses": 11,
		"draws": 0,
		"rate": 52.2,
		"pickPlayers": 15,
		"rank": 26,
		"players": [
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198435302155",
				"name": "甜瓜",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "skywrath_mage"
	},
	{
		"heroId": 120,
		"name": "破晓辰星",
		"games": 23,
		"wins": 11,
		"losses": 12,
		"draws": 0,
		"rate": 47.8,
		"pickPlayers": 11,
		"rank": 27,
		"players": [
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 6,
				"wins": 3,
				"losses": 3,
				"rate": 50
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 5,
				"wins": 4,
				"losses": 1,
				"rate": 80
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "dawnbreaker"
	},
	{
		"heroId": 111,
		"name": "孽主",
		"games": 23,
		"wins": 9,
		"losses": 14,
		"draws": 0,
		"rate": 39.1,
		"pickPlayers": 15,
		"rank": 28,
		"players": [
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 7,
				"wins": 5,
				"losses": 2,
				"rate": 71.4
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "abyssal_underlord"
	},
	{
		"heroId": 116,
		"name": "玛尔斯",
		"games": 23,
		"wins": 9,
		"losses": 14,
		"draws": 0,
		"rate": 39.1,
		"pickPlayers": 14,
		"rank": 29,
		"players": [
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "mars"
	},
	{
		"heroId": 122,
		"name": "獸",
		"games": 21,
		"wins": 12,
		"losses": 9,
		"draws": 0,
		"rate": 57.1,
		"pickPlayers": 13,
		"rank": 30,
		"players": [
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "primal_beast"
	},
	{
		"heroId": 97,
		"name": "钢背兽",
		"games": 20,
		"wins": 12,
		"losses": 8,
		"draws": 0,
		"rate": 60,
		"pickPlayers": 10,
		"rank": 31,
		"players": [
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 4,
				"wins": 2,
				"losses": 2,
				"rate": 50
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "bristleback"
	},
	{
		"heroId": 71,
		"name": "炼金术士",
		"games": 20,
		"wins": 11,
		"losses": 9,
		"draws": 0,
		"rate": 55,
		"pickPlayers": 13,
		"rank": 32,
		"players": [
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 4,
				"wins": 4,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "alchemist"
	},
	{
		"heroId": 39,
		"name": "虚空假面",
		"games": 19,
		"wins": 9,
		"losses": 10,
		"draws": 0,
		"rate": 47.4,
		"pickPlayers": 15,
		"rank": 33,
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198090681764",
				"name": "霸气",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "faceless_void"
	},
	{
		"heroId": 67,
		"name": "远古冰魄",
		"games": 19,
		"wins": 7,
		"losses": 12,
		"draws": 0,
		"rate": 36.8,
		"pickPlayers": 14,
		"rank": 34,
		"players": [
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198194150946",
				"name": "目黑川",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198425402901",
				"name": "洛宝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198423101682",
				"name": "小300",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "ancient_apparition"
	},
	{
		"heroId": 95,
		"name": "马格纳斯",
		"games": 19,
		"wins": 5,
		"losses": 14,
		"draws": 0,
		"rate": 26.3,
		"pickPlayers": 12,
		"rank": 35,
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198055004575",
				"name": "chalice",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "magnataur"
	},
	{
		"heroId": 96,
		"name": "伐木机",
		"games": 18,
		"wins": 8,
		"losses": 10,
		"draws": 0,
		"rate": 44.4,
		"pickPlayers": 10,
		"rank": 36,
		"players": [
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 6,
				"wins": 2,
				"losses": 4,
				"rate": 33.3
			},
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "shredder"
	},
	{
		"heroId": 20,
		"name": "风暴之灵",
		"games": 17,
		"wins": 9,
		"losses": 8,
		"draws": 0,
		"rate": 52.9,
		"pickPlayers": 10,
		"rank": 37,
		"players": [
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "storm_spirit"
	},
	{
		"heroId": 77,
		"name": "暗影恶魔",
		"games": 16,
		"wins": 10,
		"losses": 6,
		"draws": 0,
		"rate": 62.5,
		"pickPlayers": 10,
		"rank": 38,
		"players": [
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"games": 4,
				"wins": 4,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198127292989",
				"name": "汐湲是小考拉",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "shadow_demon"
	},
	{
		"heroId": 40,
		"name": "冥魂大帝",
		"games": 16,
		"wins": 8,
		"losses": 8,
		"draws": 0,
		"rate": 50,
		"pickPlayers": 10,
		"rank": 39,
		"players": [
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "skeleton_king"
	},
	{
		"heroId": 34,
		"name": "瘟疫法师",
		"games": 16,
		"wins": 5,
		"losses": 11,
		"draws": 0,
		"rate": 31.2,
		"pickPlayers": 12,
		"rank": 40,
		"players": [
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061960890",
				"name": "fy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "necrolyte"
	},
	{
		"heroId": 7,
		"name": "斯温",
		"games": 16,
		"wins": 4,
		"losses": 12,
		"draws": 0,
		"rate": 25,
		"pickPlayers": 9,
		"rank": 41,
		"players": [
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 5,
				"wins": 2,
				"losses": 3,
				"rate": 40
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "sven"
	},
	{
		"heroId": 54,
		"name": "克林克兹",
		"games": 15,
		"wins": 12,
		"losses": 3,
		"draws": 0,
		"rate": 80,
		"pickPlayers": 6,
		"rank": 42,
		"players": [
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 7,
				"wins": 5,
				"losses": 2,
				"rate": 71.4
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			}
		],
		"icon": "clinkz"
	},
	{
		"heroId": 85,
		"name": "干扰者",
		"games": 15,
		"wins": 9,
		"losses": 6,
		"draws": 0,
		"rate": 60,
		"pickPlayers": 10,
		"rank": 43,
		"players": [
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199118948427",
				"name": "小一",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "disruptor"
	},
	{
		"heroId": 28,
		"name": "潮汐猎人",
		"games": 15,
		"wins": 7,
		"losses": 8,
		"draws": 0,
		"rate": 46.7,
		"pickPlayers": 14,
		"rank": 44,
		"players": [
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198069346783",
				"name": "820",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198113556287",
				"name": "尤娜",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199029542255",
				"name": "一只蘇l",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "tidehunter"
	},
	{
		"heroId": 24,
		"name": "昆卡",
		"games": 14,
		"wins": 10,
		"losses": 4,
		"draws": 0,
		"rate": 71.4,
		"pickPlayers": 8,
		"rank": 45,
		"players": [
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "kunkka"
	},
	{
		"heroId": 76,
		"name": "酒仙",
		"games": 13,
		"wins": 8,
		"losses": 5,
		"draws": 0,
		"rate": 61.5,
		"pickPlayers": 4,
		"rank": 46,
		"players": [
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 6,
				"wins": 5,
				"losses": 1,
				"rate": 83.3
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "brewmaster"
	},
	{
		"heroId": 48,
		"name": "戴泽",
		"games": 13,
		"wins": 5,
		"losses": 8,
		"draws": 0,
		"rate": 38.5,
		"pickPlayers": 8,
		"rank": 47,
		"players": [
			{
				"id": "76561199526880046",
				"name": "猫猫栗大王",
				"role": "student",
				"games": 5,
				"wins": 2,
				"losses": 3,
				"rate": 40
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198450615245",
				"name": "艾琳",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "dazzle"
	},
	{
		"heroId": 86,
		"name": "司夜刺客",
		"games": 12,
		"wins": 7,
		"losses": 5,
		"draws": 0,
		"rate": 58.3,
		"pickPlayers": 8,
		"rank": 48,
		"players": [
			{
				"id": "76561198099691180",
				"name": "卡卡西kkx",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561199112411869",
				"name": "奥特馒",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "nyx_assassin"
	},
	{
		"heroId": 91,
		"name": "斯拉克",
		"games": 12,
		"wins": 6,
		"losses": 6,
		"draws": 0,
		"rate": 50,
		"pickPlayers": 10,
		"rank": 49,
		"players": [
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198103102185",
				"name": "蛋饼",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "slark"
	},
	{
		"heroId": 27,
		"name": "斯拉达",
		"games": 12,
		"wins": 5,
		"losses": 7,
		"draws": 0,
		"rate": 41.7,
		"pickPlayers": 11,
		"rank": 50,
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141235160",
				"name": "南枫",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198317196270",
				"name": "NO总",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "slardar"
	},
	{
		"heroId": 50,
		"name": "拉席克",
		"games": 11,
		"wins": 6,
		"losses": 5,
		"draws": 0,
		"rate": 54.5,
		"pickPlayers": 8,
		"rank": 51,
		"players": [
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198084944205",
				"name": "just",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "leshrac"
	},
	{
		"heroId": 60,
		"name": "赏金猎人",
		"games": 11,
		"wins": 5,
		"losses": 6,
		"draws": 0,
		"rate": 45.5,
		"pickPlayers": 4,
		"rank": 52,
		"players": [
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 7,
				"wins": 3,
				"losses": 4,
				"rate": 42.9
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "bounty_hunter"
	},
	{
		"heroId": 94,
		"name": "半人马战行者",
		"games": 11,
		"wins": 5,
		"losses": 6,
		"draws": 0,
		"rate": 45.5,
		"pickPlayers": 7,
		"rank": 53,
		"players": [
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198326318571",
				"name": "斗鸡",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096627343",
				"name": "天天",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "centaur"
	},
	{
		"heroId": 30,
		"name": "力丸",
		"games": 10,
		"wins": 10,
		"losses": 0,
		"draws": 0,
		"rate": 100,
		"pickPlayers": 3,
		"rank": 54,
		"players": [
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"games": 6,
				"wins": 6,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198840251113",
				"name": "狗哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			}
		],
		"icon": "riki"
	},
	{
		"heroId": 108,
		"name": "工程师",
		"games": 10,
		"wins": 6,
		"losses": 4,
		"draws": 0,
		"rate": 60,
		"pickPlayers": 4,
		"rank": 55,
		"players": [
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"games": 6,
				"wins": 4,
				"losses": 2,
				"rate": 66.7
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "techies"
	},
	{
		"heroId": 119,
		"name": "森海飞霞",
		"games": 10,
		"wins": 2,
		"losses": 8,
		"draws": 0,
		"rate": 20,
		"pickPlayers": 8,
		"rank": 56,
		"players": [
			{
				"id": "76561199016976357",
				"name": "小琳达",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198093744914",
				"name": "预言家",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198096592850",
				"name": "就是锐Ray",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198368622514",
				"name": "白一飞",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198314582302",
				"name": "小时走神了",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "hoodwink"
	},
	{
		"heroId": 35,
		"name": "术士",
		"games": 9,
		"wins": 5,
		"losses": 4,
		"draws": 0,
		"rate": 55.6,
		"pickPlayers": 4,
		"rank": 57,
		"players": [
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 5,
				"wins": 3,
				"losses": 2,
				"rate": 60
			},
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "warlock"
	},
	{
		"heroId": 3,
		"name": "莱恩",
		"games": 9,
		"wins": 4,
		"losses": 5,
		"draws": 0,
		"rate": 44.4,
		"pickPlayers": 9,
		"rank": 58,
		"players": [
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198098482660",
				"name": "九朵",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199118948427",
				"name": "小一",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "lion"
	},
	{
		"heroId": 46,
		"name": "露娜",
		"games": 9,
		"wins": 4,
		"losses": 5,
		"draws": 0,
		"rate": 44.4,
		"pickPlayers": 8,
		"rank": 59,
		"players": [
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049970506",
				"name": "炸毛张",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "luna"
	},
	{
		"heroId": 75,
		"name": "狼人",
		"games": 9,
		"wins": 3,
		"losses": 6,
		"draws": 0,
		"rate": 33.3,
		"pickPlayers": 6,
		"rank": 60,
		"players": [
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198064914641",
				"name": "正能量男孩wzy",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "lycan"
	},
	{
		"heroId": 93,
		"name": "巨魔战将",
		"games": 9,
		"wins": 3,
		"losses": 6,
		"draws": 0,
		"rate": 33.3,
		"pickPlayers": 7,
		"rank": 61,
		"players": [
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198097267276",
				"name": "驴哥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198049637316",
				"name": "谢彬",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "troll_warlord"
	},
	{
		"heroId": 69,
		"name": "裂魂人",
		"games": 9,
		"wins": 2,
		"losses": 7,
		"draws": 0,
		"rate": 22.2,
		"pickPlayers": 7,
		"rank": 62,
		"players": [
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 3,
				"wins": 0,
				"losses": 3,
				"rate": 0
			},
			{
				"id": "76561198333831974",
				"name": "林加德bot",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198316053183",
				"name": "沉默整个宇宙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "spirit_breaker"
	},
	{
		"heroId": 6,
		"name": "帕克",
		"games": 8,
		"wins": 4,
		"losses": 4,
		"draws": 0,
		"rate": 50,
		"pickPlayers": 7,
		"rank": 63,
		"players": [
			{
				"id": "76561198146229334",
				"name": "K9",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "puck"
	},
	{
		"heroId": 73,
		"name": "沉默术士",
		"games": 8,
		"wins": 2,
		"losses": 6,
		"draws": 0,
		"rate": 25,
		"pickPlayers": 7,
		"rank": 64,
		"players": [
			{
				"id": "76561198105474922",
				"name": "折枝狐狸",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198069219170",
				"name": "留恋",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "silencer"
	},
	{
		"heroId": 123,
		"name": "琼英碧灵",
		"games": 7,
		"wins": 6,
		"losses": 1,
		"draws": 0,
		"rate": 85.7,
		"pickPlayers": 5,
		"rank": 65,
		"players": [
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 3,
				"wins": 3,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "muerta"
	},
	{
		"heroId": 18,
		"name": "剃刀",
		"games": 7,
		"wins": 5,
		"losses": 2,
		"draws": 0,
		"rate": 71.4,
		"pickPlayers": 5,
		"rank": 66,
		"players": [
			{
				"id": "76561198047050252",
				"name": "老陈",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198107026482",
				"name": "顾非池",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198327605210",
				"name": "圣暮冬",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "razor"
	},
	{
		"heroId": 15,
		"name": "变体精灵",
		"games": 7,
		"wins": 4,
		"losses": 3,
		"draws": 0,
		"rate": 57.1,
		"pickPlayers": 5,
		"rank": 67,
		"players": [
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "morphling"
	},
	{
		"heroId": 109,
		"name": "寒冬飞龙",
		"games": 7,
		"wins": 4,
		"losses": 3,
		"draws": 0,
		"rate": 57.1,
		"pickPlayers": 3,
		"rank": 68,
		"players": [
			{
				"id": "76561198072367112",
				"name": "塔莉娅",
				"role": "student",
				"games": 4,
				"wins": 4,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "winter_wyvern"
	},
	{
		"heroId": 23,
		"name": "宙斯",
		"games": 7,
		"wins": 2,
		"losses": 5,
		"draws": 0,
		"rate": 28.6,
		"pickPlayers": 6,
		"rank": 69,
		"players": [
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198148609477",
				"name": "阿雅",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198047850023",
				"name": "小黑",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "zuus"
	},
	{
		"heroId": 72,
		"name": "祈求者",
		"games": 7,
		"wins": 2,
		"losses": 5,
		"draws": 0,
		"rate": 28.6,
		"pickPlayers": 3,
		"rank": 70,
		"players": [
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 5,
				"wins": 2,
				"losses": 3,
				"rate": 40
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "invoker"
	},
	{
		"heroId": 98,
		"name": "巨牙海民",
		"games": 7,
		"wins": 2,
		"losses": 5,
		"draws": 0,
		"rate": 28.6,
		"pickPlayers": 3,
		"rank": 71,
		"players": [
			{
				"id": "76561198939687904",
				"name": "宝哥",
				"role": "student",
				"games": 4,
				"wins": 1,
				"losses": 3,
				"rate": 25
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "tusk"
	},
	{
		"heroId": 101,
		"name": "上古巨神",
		"games": 7,
		"wins": 2,
		"losses": 5,
		"draws": 0,
		"rate": 28.6,
		"pickPlayers": 1,
		"rank": 72,
		"players": [
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 7,
				"wins": 2,
				"losses": 5,
				"rate": 28.6
			}
		],
		"icon": "elder_titan"
	},
	{
		"heroId": 74,
		"name": "殁境神蚀者",
		"games": 6,
		"wins": 4,
		"losses": 2,
		"draws": 0,
		"rate": 66.7,
		"pickPlayers": 4,
		"rank": 73,
		"players": [
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198320380006",
				"name": "湫汲",
				"role": "senior",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198141930916",
				"name": "icon",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "obsidian_destroyer"
	},
	{
		"heroId": 125,
		"name": "凯",
		"games": 6,
		"wins": 4,
		"losses": 2,
		"draws": 0,
		"rate": 66.7,
		"pickPlayers": 2,
		"rank": 74,
		"players": [
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 5,
				"wins": 4,
				"losses": 1,
				"rate": 80
			},
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "kez"
	},
	{
		"heroId": 33,
		"name": "狙击手",
		"games": 6,
		"wins": 3,
		"losses": 3,
		"draws": 0,
		"rate": 50,
		"pickPlayers": 3,
		"rank": 75,
		"players": [
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 4,
				"wins": 3,
				"losses": 1,
				"rate": 75
			},
			{
				"id": "76561198061944707",
				"name": "小刘",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198253437064",
				"name": "StopSlander",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "sniper"
	},
	{
		"heroId": 62,
		"name": "杰奇洛",
		"games": 6,
		"wins": 2,
		"losses": 4,
		"draws": 0,
		"rate": 33.3,
		"pickPlayers": 4,
		"rank": 76,
		"players": [
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"games": 3,
				"wins": 2,
				"losses": 1,
				"rate": 66.7
			},
			{
				"id": "76561198823411641",
				"name": "蛋糕",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198987356401",
				"name": "果小果是个弟弟",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "jakiro"
	},
	{
		"heroId": 82,
		"name": "食人魔魔法师",
		"games": 6,
		"wins": 2,
		"losses": 4,
		"draws": 0,
		"rate": 33.3,
		"pickPlayers": 5,
		"rank": 77,
		"players": [
			{
				"id": "76561199275773948",
				"name": "煊宝",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198184077251",
				"name": "赤小兔",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198828193312",
				"name": "猛龙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "ogre_magi"
	},
	{
		"heroId": 2,
		"name": "斧王",
		"games": 5,
		"wins": 4,
		"losses": 1,
		"draws": 0,
		"rate": 80,
		"pickPlayers": 4,
		"rank": 78,
		"players": [
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "axe"
	},
	{
		"heroId": 68,
		"name": "熊战士",
		"games": 5,
		"wins": 3,
		"losses": 2,
		"draws": 0,
		"rate": 60,
		"pickPlayers": 5,
		"rank": 79,
		"players": [
			{
				"id": "76561198204102075",
				"name": "哈力栗",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198128294443",
				"name": "flyfly",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "ursa"
	},
	{
		"heroId": 42,
		"name": "幻影刺客",
		"games": 5,
		"wins": 2,
		"losses": 3,
		"draws": 0,
		"rate": 40,
		"pickPlayers": 5,
		"rank": 80,
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198156759581",
				"name": "AQ",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "phantom_assassin"
	},
	{
		"heroId": 45,
		"name": "冥界亚龙",
		"games": 5,
		"wins": 2,
		"losses": 3,
		"draws": 0,
		"rate": 40,
		"pickPlayers": 4,
		"rank": 81,
		"players": [
			{
				"id": "76561198042593402",
				"name": "faith",
				"role": "mid",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198069346783",
				"name": "820邹倚天",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "viper"
	},
	{
		"heroId": 70,
		"name": "矮人直升机",
		"games": 5,
		"wins": 2,
		"losses": 3,
		"draws": 0,
		"rate": 40,
		"pickPlayers": 1,
		"rank": 82,
		"players": [
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 5,
				"wins": 2,
				"losses": 3,
				"rate": 40
			}
		],
		"icon": "gyrocopter"
	},
	{
		"heroId": 87,
		"name": "娜迦海妖",
		"games": 5,
		"wins": 2,
		"losses": 3,
		"draws": 0,
		"rate": 40,
		"pickPlayers": 3,
		"rank": 83,
		"players": [
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198097188123",
				"name": "白也想开Rs7",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "naga_siren"
	},
	{
		"heroId": 16,
		"name": "幻影长矛手",
		"games": 5,
		"wins": 1,
		"losses": 4,
		"draws": 0,
		"rate": 20,
		"pickPlayers": 5,
		"rank": 84,
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198048774243",
				"name": "hao",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "phantom_lancer"
	},
	{
		"heroId": 104,
		"name": "大地之灵",
		"games": 5,
		"wins": 0,
		"losses": 5,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 1,
		"rank": 85,
		"players": [
			{
				"id": "76561199226831858",
				"name": "林九鸽",
				"role": "student",
				"games": 5,
				"wins": 0,
				"losses": 5,
				"rate": 0
			}
		],
		"icon": "earth_spirit"
	},
	{
		"heroId": 80,
		"name": "米波",
		"games": 4,
		"wins": 3,
		"losses": 1,
		"draws": 0,
		"rate": 75,
		"pickPlayers": 3,
		"rank": 86,
		"players": [
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"games": 2,
				"wins": 2,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "meepo"
	},
	{
		"heroId": 57,
		"name": "哈斯卡",
		"games": 4,
		"wins": 2,
		"losses": 2,
		"draws": 0,
		"rate": 50,
		"pickPlayers": 2,
		"rank": 87,
		"players": [
			{
				"id": "76561198711072662",
				"name": "清清清清倾",
				"role": "senior",
				"games": 3,
				"wins": 1,
				"losses": 2,
				"rate": 33.3
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			}
		],
		"icon": "huskar"
	},
	{
		"heroId": 105,
		"name": "恐怖利刃",
		"games": 4,
		"wins": 1,
		"losses": 3,
		"draws": 0,
		"rate": 25,
		"pickPlayers": 4,
		"rank": 88,
		"players": [
			{
				"id": "76561198355144928",
				"name": "艾斯yoona",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198103862360",
				"name": "Swan♥",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198068647788",
				"name": "sylar",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198050403391",
				"name": "zhou",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "terrorblade"
	},
	{
		"heroId": 83,
		"name": "不朽尸王",
		"games": 4,
		"wins": 0,
		"losses": 4,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 3,
		"rank": 89,
		"players": [
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			},
			{
				"id": "76561198094396953",
				"name": "爱丝艾芙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198156121089",
				"name": "tyf唐亦风",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "undying"
	},
	{
		"heroId": 22,
		"name": "复仇之魂",
		"games": 3,
		"wins": 2,
		"losses": 1,
		"draws": 0,
		"rate": 66.7,
		"pickPlayers": 3,
		"rank": 90,
		"players": [
			{
				"id": "76561198101137412",
				"name": "电竞迟小超",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198073971421",
				"name": "zsmj",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198086791602",
				"name": "三酒OuO",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "vengefulspirit"
	},
	{
		"heroId": 53,
		"name": "黑暗贤者",
		"games": 3,
		"wins": 2,
		"losses": 1,
		"draws": 0,
		"rate": 66.7,
		"pickPlayers": 2,
		"rank": 91,
		"players": [
			{
				"id": "76561198815594872",
				"name": "doinb",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198090224486",
				"name": "xxs",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			}
		],
		"icon": "dark_seer"
	},
	{
		"heroId": 1,
		"name": "莉娜",
		"games": 3,
		"wins": 1,
		"losses": 2,
		"draws": 0,
		"rate": 33.3,
		"pickPlayers": 2,
		"rank": 92,
		"players": [
			{
				"id": "76561198329731900",
				"name": "阿芳",
				"role": "student",
				"games": 2,
				"wins": 1,
				"losses": 1,
				"rate": 50
			},
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "lina"
	},
	{
		"heroId": 17,
		"name": "帕吉",
		"games": 3,
		"wins": 1,
		"losses": 2,
		"draws": 0,
		"rate": 33.3,
		"pickPlayers": 3,
		"rank": 93,
		"players": [
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198099398638",
				"name": "风咒",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "pudge"
	},
	{
		"heroId": 107,
		"name": "神谕者",
		"games": 3,
		"wins": 1,
		"losses": 2,
		"draws": 0,
		"rate": 33.3,
		"pickPlayers": 3,
		"rank": 94,
		"players": [
			{
				"id": "76561198814345769",
				"name": "小菡菡",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199030672947",
				"name": "朝朝",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "oracle"
	},
	{
		"heroId": 113,
		"name": "石鳞剑士",
		"games": 3,
		"wins": 0,
		"losses": 3,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 3,
		"rank": 95,
		"players": [
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198821306102",
				"name": "小胡",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198067128891",
				"name": "maybe",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "pangolier"
	},
	{
		"heroId": 126,
		"name": "朗戈",
		"games": 3,
		"wins": 0,
		"losses": 3,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 3,
		"rank": 96,
		"players": [
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198860450819",
				"name": "牙牙",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "largo"
	},
	{
		"heroId": 41,
		"name": "死亡先知",
		"games": 2,
		"wins": 1,
		"losses": 1,
		"draws": 0,
		"rate": 50,
		"pickPlayers": 2,
		"rank": 97,
		"players": [
			{
				"id": "76561198064657097",
				"name": "tzy",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "death_prophet"
	},
	{
		"heroId": 43,
		"name": "帕格纳",
		"games": 2,
		"wins": 1,
		"losses": 1,
		"draws": 0,
		"rate": 50,
		"pickPlayers": 2,
		"rank": 98,
		"players": [
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198099747667",
				"name": "棋迷",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "pugna"
	},
	{
		"heroId": 65,
		"name": "幽鬼",
		"games": 2,
		"wins": 1,
		"losses": 1,
		"draws": 0,
		"rate": 50,
		"pickPlayers": 2,
		"rank": 99,
		"players": [
			{
				"id": "76561198371079398",
				"name": "骇客",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561199016981126",
				"name": "小野酱ww",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "spectre"
	},
	{
		"heroId": 103,
		"name": "灰烬之灵",
		"games": 2,
		"wins": 1,
		"losses": 1,
		"draws": 0,
		"rate": 50,
		"pickPlayers": 2,
		"rank": 100,
		"players": [
			{
				"id": "76561198162483696",
				"name": "emo",
				"role": "senior",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			},
			{
				"id": "76561198320687010",
				"name": "小铅笔",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "ember_spirit"
	},
	{
		"heroId": 31,
		"name": "谜团",
		"games": 2,
		"wins": 0,
		"losses": 2,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 1,
		"rank": 101,
		"players": [
			{
				"id": "76561199022765223",
				"name": "sed",
				"role": "student",
				"games": 2,
				"wins": 0,
				"losses": 2,
				"rate": 0
			}
		],
		"icon": "enigma"
	},
	{
		"heroId": 106,
		"name": "凤凰",
		"games": 2,
		"wins": 0,
		"losses": 2,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 2,
		"rank": 102,
		"players": [
			{
				"id": "76561198330054295",
				"name": "小蝴蝶",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			},
			{
				"id": "76561198051157922",
				"name": "longdd",
				"role": "mid",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "phoenix"
	},
	{
		"heroId": 88,
		"name": "光之守卫",
		"games": 1,
		"wins": 1,
		"losses": 0,
		"draws": 0,
		"rate": 100,
		"pickPlayers": 1,
		"rank": 103,
		"players": [
			{
				"id": "76561198050310737",
				"name": "YYF",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			}
		],
		"icon": "keeper_of_the_light"
	},
	{
		"heroId": 92,
		"name": "美杜莎",
		"games": 1,
		"wins": 1,
		"losses": 0,
		"draws": 0,
		"rate": 100,
		"pickPlayers": 1,
		"rank": 104,
		"players": [
			{
				"id": "76561198100837535",
				"name": "林仔",
				"role": "mid",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			}
		],
		"icon": "medusa"
	},
	{
		"heroId": 102,
		"name": "军团指挥官",
		"games": 1,
		"wins": 1,
		"losses": 0,
		"draws": 0,
		"rate": 100,
		"pickPlayers": 1,
		"rank": 105,
		"players": [
			{
				"id": "76561198330156474",
				"name": "陈怀安_Aaa",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			}
		],
		"icon": "legion_commander"
	},
	{
		"heroId": 110,
		"name": "天穹守望者",
		"games": 1,
		"wins": 1,
		"losses": 0,
		"draws": 0,
		"rate": 100,
		"pickPlayers": 1,
		"rank": 106,
		"players": [
			{
				"id": "76561198141216409",
				"name": "白仔",
				"role": "student",
				"games": 1,
				"wins": 1,
				"losses": 0,
				"rate": 100
			}
		],
		"icon": "arc_warden"
	},
	{
		"heroId": 0,
		"name": "主宰",
		"games": 1,
		"wins": 0,
		"losses": 1,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 1,
		"rank": 107,
		"players": [
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "juggernaut"
	},
	{
		"heroId": 11,
		"name": "血魔",
		"games": 1,
		"wins": 0,
		"losses": 1,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 1,
		"rank": 108,
		"players": [
			{
				"id": "76561198178463831",
				"name": "解说小海",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "bloodseeker"
	},
	{
		"heroId": 38,
		"name": "剧毒术士",
		"games": 1,
		"wins": 0,
		"losses": 1,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 1,
		"rank": 109,
		"players": [
			{
				"id": "76561198096434531",
				"name": "杰出",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "venomancer"
	},
	{
		"heroId": 56,
		"name": "魅惑魔女",
		"games": 1,
		"wins": 0,
		"losses": 1,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 1,
		"rank": 110,
		"players": [
			{
				"id": "76561198142644856",
				"name": "Ero",
				"role": "student",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "enchantress"
	},
	{
		"heroId": 59,
		"name": "育母蜘蛛",
		"games": 1,
		"wins": 0,
		"losses": 1,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 1,
		"rank": 111,
		"players": [
			{
				"id": "76561198096443438",
				"name": "圣子华炼",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "broodmother"
	},
	{
		"heroId": 78,
		"name": "德鲁伊",
		"games": 1,
		"wins": 0,
		"losses": 1,
		"draws": 0,
		"rate": 0,
		"pickPlayers": 1,
		"rank": 112,
		"players": [
			{
				"id": "76561198351689216",
				"name": "TK",
				"role": "senior",
				"games": 1,
				"wins": 0,
				"losses": 1,
				"rate": 0
			}
		],
		"icon": "lone_druid"
	}
];

export const CDEC_FUN_BOARDS: readonly CdecFunBoard[] = [
	{
		"key": "heropool",
		"title": "英雄海",
		"note": "≥5 场 · 用过不同英雄最多且胜率最高",
		"rows": [
			{
				"name": "zhou",
				"role": "mid",
				"value": "20 个英雄",
				"sub": "胜率 60.0% · 35 场 21 胜"
			},
			{
				"name": "解说小海",
				"role": "student",
				"value": "20 个英雄",
				"sub": "胜率 45.2% · 31 场 14 胜"
			},
			{
				"name": "林仔",
				"role": "mid",
				"value": "19 个英雄",
				"sub": "胜率 58.1% · 31 场 18 胜"
			},
			{
				"name": "圣子华炼",
				"role": "senior",
				"value": "18 个英雄",
				"sub": "胜率 29.6% · 27 场 8 胜"
			},
			{
				"name": "九朵",
				"role": "student",
				"value": "17 个英雄",
				"sub": "胜率 44.0% · 25 场 11 胜"
			}
		]
	},
	{
		"key": "onetrick",
		"title": "绝活哥",
		"note": "单个英雄使用最多且胜率最高（≥3 场）",
		"rows": [
			{
				"name": "老陈",
				"role": "student",
				"value": "100.0%",
				"sub": "力丸 · 6 场 6 胜"
			},
			{
				"name": "YYF",
				"role": "mid",
				"value": "100.0%",
				"sub": "沙王 · 4 场 4 胜"
			},
			{
				"name": "塔莉娅",
				"role": "student",
				"value": "100.0%",
				"sub": "寒冬飞龙 · 4 场 4 胜"
			},
			{
				"name": "狗哥",
				"role": "student",
				"value": "100.0%",
				"sub": "沙王 · 4 场 4 胜"
			},
			{
				"name": "maybe",
				"role": "senior",
				"value": "100.0%",
				"sub": "小小 · 4 场 4 胜"
			}
		]
	},
	{
		"key": "loser",
		"title": "送分童子",
		"note": "负场最多",
		"rows": [
			{
				"name": "白一飞",
				"role": "student",
				"value": "21 负",
				"sub": "33 场 12 胜 · 胜率 36.4%"
			},
			{
				"name": "sed",
				"role": "student",
				"value": "20 负",
				"sub": "31 场 11 胜 · 胜率 35.5%"
			},
			{
				"name": "圣子华炼",
				"role": "senior",
				"value": "19 负",
				"sub": "27 场 8 胜 · 胜率 29.6%"
			},
			{
				"name": "棋迷",
				"role": "student",
				"value": "19 负",
				"sub": "31 场 12 胜 · 胜率 38.7%"
			},
			{
				"name": "longdd",
				"role": "mid",
				"value": "18 负",
				"sub": "30 场 12 胜 · 胜率 40.0%"
			}
		]
	},
	{
		"key": "climber",
		"title": "上分机器",
		"note": "档案内净涨分最多",
		"rows": [
			{
				"name": "狗哥",
				"role": "student",
				"value": "+28.5 分",
				"sub": "18 胜 5 负"
			},
			{
				"name": "骇客",
				"role": "student",
				"value": "+23.5 分",
				"sub": "17 胜 7 负"
			},
			{
				"name": "tzy",
				"role": "mid",
				"value": "+21.5 分",
				"sub": "16 胜 7 负"
			},
			{
				"name": "zhou",
				"role": "mid",
				"value": "+21 分",
				"sub": "21 胜 14 负"
			},
			{
				"name": "小黑",
				"role": "student",
				"value": "+20 分",
				"sub": "16 胜 8 负"
			}
		]
	},
	{
		"key": "winrun",
		"title": "连胜收割机",
		"note": "最长连胜",
		"rows": [
			{
				"name": "目黑川",
				"role": "student",
				"value": "10 连胜",
				"sub": "13 场 11 胜"
			},
			{
				"name": "icon",
				"role": "student",
				"value": "9 连胜",
				"sub": "29 场 17 胜"
			},
			{
				"name": "狗哥",
				"role": "student",
				"value": "9 连胜",
				"sub": "23 场 18 胜"
			},
			{
				"name": "faith",
				"role": "mid",
				"value": "8 连胜",
				"sub": "21 场 13 胜"
			},
			{
				"name": "哈力栗",
				"role": "student",
				"value": "8 连胜",
				"sub": "9 场 8 胜"
			}
		]
	},
	{
		"key": "loserun",
		"title": "连败钉子户",
		"note": "最长连败",
		"rows": [
			{
				"name": "正能量男孩wzy",
				"role": "senior",
				"value": "12 连败",
				"sub": "14 场 1 胜"
			},
			{
				"name": "圣子华炼",
				"role": "senior",
				"value": "9 连败",
				"sub": "27 场 8 胜"
			},
			{
				"name": "电竞迟小超",
				"role": "student",
				"value": "9 连败",
				"sub": "20 场 8 胜"
			},
			{
				"name": "林九鸽",
				"role": "student",
				"value": "8 连败",
				"sub": "32 场 15 胜"
			},
			{
				"name": "Ero",
				"role": "student",
				"value": "8 连败",
				"sub": "22 场 8 胜"
			}
		]
	},
	{
		"key": "hardhead",
		"title": "头铁",
		"note": "同一英雄 ≥2 场 · 胜率最低还一直选",
		"rows": [
			{
				"name": "朝朝",
				"role": "student",
				"value": "0.0%",
				"sub": "巫医 · 5 场 0 胜"
			},
			{
				"name": "林九鸽",
				"role": "student",
				"value": "0.0%",
				"sub": "大地之灵 · 5 场 0 胜"
			},
			{
				"name": "YYF",
				"role": "mid",
				"value": "0.0%",
				"sub": "马格纳斯 · 3 场 0 胜"
			},
			{
				"name": "doinb",
				"role": "student",
				"value": "0.0%",
				"sub": "伐木机 · 3 场 0 胜"
			},
			{
				"name": "hao",
				"role": "mid",
				"value": "0.0%",
				"sub": "虚无之灵 · 3 场 0 胜"
			}
		]
	},
	{
		"key": "coinflip",
		"title": "感觉白打",
		"note": "场次 >5 · 官方积分最接近 100（已上榜）",
		"rows": [
			{
				"name": "小蝴蝶",
				"role": "student",
				"value": "100.5 分",
				"sub": "23 场 10 胜 13 负 · 胜率 43.5%"
			},
			{
				"name": "tyf唐亦风",
				"role": "student",
				"value": "99.5 分",
				"sub": "19 场 8 胜 11 负 · 胜率 42.1%"
			},
			{
				"name": "湫汲",
				"role": "senior",
				"value": "100.5 分",
				"sub": "16 场 7 胜 9 负 · 胜率 43.8%"
			},
			{
				"name": "小琳达",
				"role": "student",
				"value": "100.5 分",
				"sub": "9 场 4 胜 5 负 · 胜率 44.4%"
			},
			{
				"name": "白也想开Rs7",
				"role": "senior",
				"value": "100.5 分",
				"sub": "9 场 4 胜 5 负 · 胜率 44.4%"
			}
		]
	},
	{
		"key": "dayking",
		"title": "白天の王",
		"note": "10:00–18:00 开赛 · 胜率最高（≥2 场）",
		"rows": [
			{
				"name": "尤娜",
				"role": "student",
				"value": "100.0%",
				"sub": "4 场 4 胜"
			},
			{
				"name": "哈力栗",
				"role": "student",
				"value": "100.0%",
				"sub": "3 场 3 胜"
			},
			{
				"name": "马飞飞",
				"role": "student",
				"value": "100.0%",
				"sub": "2 场 2 胜"
			},
			{
				"name": "骇客",
				"role": "student",
				"value": "92.9%",
				"sub": "14 场 13 胜"
			},
			{
				"name": "霸气",
				"role": "senior",
				"value": "88.9%",
				"sub": "9 场 8 胜"
			}
		]
	},
	{
		"key": "nightking",
		"title": "夜神",
		"note": "18:00–次日 06:00 开赛 · 胜率最高（≥2 场）",
		"rows": [
			{
				"name": "汐湲是小考拉",
				"role": "student",
				"value": "100.0%",
				"sub": "5 场 5 胜"
			},
			{
				"name": "just",
				"role": "senior",
				"value": "100.0%",
				"sub": "3 场 3 胜"
			},
			{
				"name": "B站_阿烟Ayann",
				"role": "student",
				"value": "100.0%",
				"sub": "2 场 2 胜"
			},
			{
				"name": "天天",
				"role": "student",
				"value": "100.0%",
				"sub": "2 场 2 胜"
			},
			{
				"name": "谢彬",
				"role": "mid",
				"value": "100.0%",
				"sub": "2 场 2 胜"
			}
		]
	},
	{
		"key": "nightowl",
		"title": "熬夜冠军",
		"note": "23:00–次日 06:00 开赛 · 场次最多（≥2 场）",
		"rows": [
			{
				"name": "三酒OuO",
				"role": "student",
				"value": "9 场",
				"sub": "8 胜"
			},
			{
				"name": "小菡菡",
				"role": "student",
				"value": "9 场",
				"sub": "7 胜"
			},
			{
				"name": "小刘",
				"role": "mid",
				"value": "9 场",
				"sub": "4 胜"
			},
			{
				"name": "K9",
				"role": "mid",
				"value": "9 场",
				"sub": "3 胜"
			},
			{
				"name": "圣子华炼",
				"role": "senior",
				"value": "9 场",
				"sub": "2 胜"
			}
		]
	},
	{
		"key": "fast",
		"title": "速通大师",
		"note": "平均对局时长最短（≥2 场）",
		"rows": [
			{
				"name": "蛋饼",
				"role": "mid",
				"value": "44:13",
				"sub": "27 场"
			},
			{
				"name": "小一",
				"role": "student",
				"value": "45:06",
				"sub": "5 场"
			},
			{
				"name": "朝朝",
				"role": "student",
				"value": "46:44",
				"sub": "24 场"
			},
			{
				"name": "天天",
				"role": "student",
				"value": "47:04",
				"sub": "9 场"
			},
			{
				"name": "Vv是蔚蔚",
				"role": "student",
				"value": "47:38",
				"sub": "7 场"
			}
		]
	},
	{
		"key": "slow",
		"title": "最强膀胱",
		"note": "平均对局时长最长（≥2 场）",
		"rows": [
			{
				"name": "doinb",
				"role": "student",
				"value": "61:11",
				"sub": "19 场"
			},
			{
				"name": "目黑川",
				"role": "student",
				"value": "61:09",
				"sub": "13 场"
			},
			{
				"name": "叶知秋",
				"role": "student",
				"value": "60:50",
				"sub": "5 场"
			},
			{
				"name": "fy",
				"role": "senior",
				"value": "59:31",
				"sub": "16 场"
			},
			{
				"name": "哈力栗",
				"role": "student",
				"value": "59:07",
				"sub": "9 场"
			}
		]
	},
	{
		"key": "dragon",
		"title": "龙王归来",
		"note": "探底回升 · 先低后高，按回升名次排",
		"rows": [
			{
				"name": "maybe",
				"role": "senior",
				"value": "↑70 位",
				"sub": "12-29 第93 → 12-30 第23"
			},
			{
				"name": "果小果是个弟弟",
				"role": "student",
				"value": "↑54 位",
				"sub": "12-29 第71 → 12-30 第17"
			},
			{
				"name": "hao",
				"role": "mid",
				"value": "↑50 位",
				"sub": "12-29 第78 → 12-31 第28"
			},
			{
				"name": "蛋饼",
				"role": "mid",
				"value": "↑49 位",
				"sub": "12-29 第82 → 12-30 第33"
			},
			{
				"name": "林九鸽",
				"role": "student",
				"value": "↑44 位",
				"sub": "12-29 第91 → 12-31 第47"
			}
		]
	},
	{
		"key": "past",
		"title": "回不到的过去",
		"note": "冲高回落 · 先高后低，山顶站岗榜",
		"rows": [
			{
				"name": "longdd",
				"role": "mid",
				"value": "↓78 位",
				"sub": "12-29 第10 → 12-30 第88"
			},
			{
				"name": "林加德bot",
				"role": "student",
				"value": "↓56 位",
				"sub": "12-29 第15 → 12-30 第71"
			},
			{
				"name": "Ero",
				"role": "student",
				"value": "↓47 位",
				"sub": "12-29 第49 → 12-30 第96"
			},
			{
				"name": "猛龙",
				"role": "student",
				"value": "↓45 位",
				"sub": "12-29 第41 → 12-31 第86"
			},
			{
				"name": "尤娜",
				"role": "student",
				"value": "↓42 位",
				"sub": "12-29 第48 → 12-30 第90"
			}
		]
	},
	{
		"key": "god",
		"title": "神",
		"note": "目前70%",
		"rows": [
			{
				"name": "谢彬",
				"role": "mid",
				"value": "98 分",
				"sub": "13 场 5 胜 8 负 · 胜率 38.5%"
			}
		]
	}
];

export const CDEC_REPORTS: readonly CdecDailyReport[] = [
	{
		"date": "2026-12-29",
		"phaseLabel": "第 1 比赛日",
		"dayIndex": 1,
		"hasData": true,
		"summary": {
			"games": 83,
			"decided": 83,
			"draws": 0,
			"kills": 4631,
			"avgDuration": 3072,
			"radiantWins": 51,
			"direWins": 32
		},
		"movers": {
			"up": [
				{
					"id": "76561198047850023",
					"name": "小黑",
					"role": "student",
					"delta": 16.5,
					"games": 10,
					"wins": 9,
					"score": 120,
					"rank": 5
				},
				{
					"id": "76561198141930916",
					"name": "icon",
					"role": "student",
					"delta": 15.5,
					"games": 13,
					"wins": 10,
					"score": 116,
					"rank": 10
				},
				{
					"id": "76561198069219170",
					"name": "留恋",
					"role": "student",
					"delta": 14,
					"games": 14,
					"wins": 10,
					"score": 117.5,
					"rank": 7
				},
				{
					"id": "76561198072367112",
					"name": "塔莉娅",
					"role": "student",
					"delta": 13,
					"games": 10,
					"wins": 8,
					"score": 116.5,
					"rank": 9
				},
				{
					"id": "76561198064657097",
					"name": "tzy",
					"role": "mid",
					"delta": 12.5,
					"games": 8,
					"wins": 7,
					"score": 121.5,
					"rank": 3
				},
				{
					"id": "76561199275773948",
					"name": "煊宝",
					"role": "student",
					"delta": 11.5,
					"games": 11,
					"wins": 8,
					"score": 115,
					"rank": 13
				},
				{
					"id": "76561198050403391",
					"name": "zhou",
					"role": "mid",
					"delta": 11,
					"games": 16,
					"wins": 10,
					"score": 121,
					"rank": 4
				},
				{
					"id": "76561198047050252",
					"name": "老陈",
					"role": "student",
					"delta": 10.5,
					"games": 7,
					"wins": 6,
					"score": 115.5,
					"rank": 11
				},
				{
					"id": "76561198090681764",
					"name": "霸气",
					"role": "senior",
					"delta": 10.5,
					"games": 7,
					"wins": 6,
					"score": 113,
					"rank": 20
				},
				{
					"id": "76561198051157922",
					"name": "longdd",
					"role": "mid",
					"delta": 10,
					"games": 12,
					"wins": 8,
					"score": 97,
					"rank": 85
				},
				{
					"id": "76561198090224486",
					"name": "xxs",
					"role": "senior",
					"delta": 10,
					"games": 5,
					"wins": 5,
					"score": 115.5,
					"rank": 12
				},
				{
					"id": "76561198204102075",
					"name": "哈力栗",
					"role": "student",
					"delta": 10,
					"games": 5,
					"wins": 5,
					"score": 114.5,
					"rank": 15
				},
				{
					"id": "76561198042593402",
					"name": "faith",
					"role": "mid",
					"delta": 8.5,
					"games": 6,
					"wins": 5,
					"score": 114,
					"rank": 18
				},
				{
					"id": "76561198333831974",
					"name": "林加德bot",
					"role": "student",
					"delta": 8,
					"games": 4,
					"wins": 4,
					"score": 101,
					"rank": 68
				},
				{
					"id": "76561198371079398",
					"name": "骇客",
					"role": "student",
					"delta": 8,
					"games": 11,
					"wins": 7,
					"score": 123.5,
					"rank": 2
				},
				{
					"id": "76561198096627343",
					"name": "天天",
					"role": "student",
					"delta": 7.5,
					"games": 9,
					"wins": 6,
					"score": 107.5,
					"rank": 39
				},
				{
					"id": "76561198162483696",
					"name": "emo",
					"role": "senior",
					"delta": 7,
					"games": 7,
					"wins": 5,
					"score": 111,
					"rank": 24
				},
				{
					"id": "76561198084944205",
					"name": "just",
					"role": "senior",
					"delta": 7,
					"games": 7,
					"wins": 5,
					"score": 111,
					"rank": 26
				},
				{
					"id": "76561198821306102",
					"name": "小胡",
					"role": "student",
					"delta": 7,
					"games": 14,
					"wins": 8,
					"score": 112,
					"rank": 22
				},
				{
					"id": "76561198096434531",
					"name": "杰出",
					"role": "student",
					"delta": 7,
					"games": 7,
					"wins": 5,
					"score": 111,
					"rank": 27
				},
				{
					"id": "76561198107026482",
					"name": "顾非池",
					"role": "student",
					"delta": 7,
					"games": 14,
					"wins": 8,
					"score": 108.5,
					"rank": 33
				},
				{
					"id": "76561198116340418",
					"name": "弥海砂c",
					"role": "student",
					"delta": 6.5,
					"games": 5,
					"wins": 4,
					"score": 110,
					"rank": 30
				},
				{
					"id": "76561198127292989",
					"name": "汐湲是小考拉",
					"role": "student",
					"delta": 6.5,
					"games": 5,
					"wins": 4,
					"score": 114.5,
					"rank": 14
				},
				{
					"id": "76561198194150946",
					"name": "目黑川",
					"role": "student",
					"delta": 6.5,
					"games": 5,
					"wins": 4,
					"score": 119,
					"rank": 6
				},
				{
					"id": "76561198840251113",
					"name": "狗哥",
					"role": "student",
					"delta": 6,
					"games": 10,
					"wins": 6,
					"score": 128.5,
					"rank": 1
				},
				{
					"id": "76561198156759581",
					"name": "AQ",
					"role": "senior",
					"delta": 5,
					"games": 6,
					"wins": 4,
					"score": 114,
					"rank": 17
				},
				{
					"id": "76561198099691180",
					"name": "卡卡西kkx",
					"role": "student",
					"delta": 5,
					"games": 6,
					"wins": 4,
					"score": 102,
					"rank": 62
				},
				{
					"id": "76561198100837535",
					"name": "林仔",
					"role": "mid",
					"delta": 5,
					"games": 13,
					"wins": 7,
					"score": 116.5,
					"rank": 8
				},
				{
					"id": "76561198096592850",
					"name": "就是锐Ray",
					"role": "student",
					"delta": 4.5,
					"games": 11,
					"wins": 6,
					"score": 114,
					"rank": 16
				},
				{
					"id": "76561198823411641",
					"name": "蛋糕",
					"role": "student",
					"delta": 4.5,
					"games": 4,
					"wins": 3,
					"score": 108,
					"rank": 37
				},
				{
					"id": "76561198099398638",
					"name": "风咒",
					"role": "student",
					"delta": 4.5,
					"games": 4,
					"wins": 3,
					"score": 106,
					"rank": 40
				},
				{
					"id": "76561198253437064",
					"name": "StopSlander",
					"role": "student",
					"delta": 4,
					"games": 9,
					"wins": 5,
					"score": 111.5,
					"rank": 23
				},
				{
					"id": "76561198156492315",
					"name": "马飞飞",
					"role": "student",
					"delta": 4,
					"games": 2,
					"wins": 2,
					"score": 104,
					"rank": 51
				},
				{
					"id": "76561198815594872",
					"name": "doinb",
					"role": "student",
					"delta": 3.5,
					"games": 7,
					"wins": 4,
					"score": 103,
					"rank": 54
				},
				{
					"id": "76561198061960890",
					"name": "fy",
					"role": "senior",
					"delta": 3.5,
					"games": 7,
					"wins": 4,
					"score": 111,
					"rank": 25
				},
				{
					"id": "76561199029542255",
					"name": "一只蘇l",
					"role": "student",
					"delta": 3.5,
					"games": 7,
					"wins": 4,
					"score": 113,
					"rank": 19
				},
				{
					"id": "76561198049970506",
					"name": "炸毛张",
					"role": "student",
					"delta": 3.5,
					"games": 14,
					"wins": 7,
					"score": 104,
					"rank": 49
				},
				{
					"id": "76561198141216409",
					"name": "白仔",
					"role": "student",
					"delta": 3.5,
					"games": 7,
					"wins": 4,
					"score": 102.5,
					"rank": 60
				},
				{
					"id": "76561198050310737",
					"name": "YYF",
					"role": "mid",
					"delta": 3,
					"games": 12,
					"wins": 6,
					"score": 101,
					"rank": 66
				},
				{
					"id": "76561198327605210",
					"name": "圣暮冬",
					"role": "student",
					"delta": 3,
					"games": 12,
					"wins": 6,
					"score": 108,
					"rank": 34
				},
				{
					"id": "76561199016976357",
					"name": "小琳达",
					"role": "student",
					"delta": 3,
					"games": 5,
					"wins": 3,
					"score": 100.5,
					"rank": 71
				},
				{
					"id": "76561198711072662",
					"name": "清清清清倾",
					"role": "senior",
					"delta": 3,
					"games": 5,
					"wins": 3,
					"score": 105.5,
					"rank": 44
				},
				{
					"id": "76561198828193312",
					"name": "猛龙",
					"role": "student",
					"delta": 3,
					"games": 12,
					"wins": 6,
					"score": 97,
					"rank": 86
				},
				{
					"id": "76561198055004575",
					"name": "chalice",
					"role": "senior",
					"delta": 2.5,
					"games": 10,
					"wins": 5,
					"score": 105.5,
					"rank": 41
				},
				{
					"id": "76561198156121089",
					"name": "tyf唐亦风",
					"role": "student",
					"delta": 2.5,
					"games": 10,
					"wins": 5,
					"score": 99.5,
					"rank": 74
				},
				{
					"id": "76561198435302155",
					"name": "甜瓜",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 99,
					"rank": 77
				},
				{
					"id": "76561198148609477",
					"name": "阿雅",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 103,
					"rank": 56
				},
				{
					"id": "76561198142644856",
					"name": "Ero",
					"role": "student",
					"delta": 2,
					"games": 8,
					"wins": 4,
					"score": 95,
					"rank": 95
				},
				{
					"id": "76561198113556287",
					"name": "尤娜",
					"role": "student",
					"delta": 2,
					"games": 8,
					"wins": 4,
					"score": 98,
					"rank": 81
				},
				{
					"id": "76561199526880046",
					"name": "猫猫栗大王",
					"role": "student",
					"delta": 2,
					"games": 8,
					"wins": 4,
					"score": 103.5,
					"rank": 53
				},
				{
					"id": "76561198450615245",
					"name": "艾琳",
					"role": "student",
					"delta": 2,
					"games": 8,
					"wins": 4,
					"score": 102.5,
					"rank": 61
				},
				{
					"id": "76561198184077251",
					"name": "赤小兔",
					"role": "student",
					"delta": 2,
					"games": 1,
					"wins": 1,
					"score": 108,
					"rank": 38
				},
				{
					"id": "76561198317196270",
					"name": "NO总",
					"role": "student",
					"delta": 1.5,
					"games": 13,
					"wins": 6,
					"score": 102.5,
					"rank": 59
				},
				{
					"id": "76561198073971421",
					"name": "zsmj",
					"role": "mid",
					"delta": 1.5,
					"games": 13,
					"wins": 6,
					"score": 101.5,
					"rank": 64
				},
				{
					"id": "76561198086791602",
					"name": "三酒OuO",
					"role": "student",
					"delta": 1.5,
					"games": 6,
					"wins": 3,
					"score": 112.5,
					"rank": 21
				},
				{
					"id": "76561199112411869",
					"name": "奥特馒",
					"role": "student",
					"delta": 1.5,
					"games": 6,
					"wins": 3,
					"score": 108,
					"rank": 35
				},
				{
					"id": "76561198860450819",
					"name": "牙牙",
					"role": "student",
					"delta": 1.5,
					"games": 6,
					"wins": 3,
					"score": 103.5,
					"rank": 52
				},
				{
					"id": "76561198146229334",
					"name": "K9",
					"role": "mid",
					"delta": 1,
					"games": 4,
					"wins": 2,
					"score": 98.5,
					"rank": 78
				},
				{
					"id": "76561198314582302",
					"name": "小时走神了",
					"role": "student",
					"delta": 1,
					"games": 4,
					"wins": 2,
					"score": 104.5,
					"rank": 48
				},
				{
					"id": "76561198814345769",
					"name": "小菡菡",
					"role": "student",
					"delta": 0.5,
					"games": 9,
					"wins": 4,
					"score": 109,
					"rank": 32
				},
				{
					"id": "76561198320380006",
					"name": "湫汲",
					"role": "senior",
					"delta": 0.5,
					"games": 2,
					"wins": 1,
					"score": 100.5,
					"rank": 70
				}
			],
			"down": [
				{
					"id": "76561199030672947",
					"name": "朝朝",
					"role": "student",
					"delta": -12.5,
					"games": 13,
					"wins": 2,
					"score": 92,
					"rank": 101
				},
				{
					"id": "76561198103862360",
					"name": "Swan♥",
					"role": "student",
					"delta": -10.5,
					"games": 7,
					"wins": 0,
					"score": 101,
					"rank": 67
				},
				{
					"id": "76561198368622514",
					"name": "白一飞",
					"role": "student",
					"delta": -10.5,
					"games": 14,
					"wins": 3,
					"score": 92.5,
					"rank": 99
				},
				{
					"id": "76561198064914641",
					"name": "正能量男孩wzy",
					"role": "senior",
					"delta": -9,
					"games": 6,
					"wins": 0,
					"score": 82.5,
					"rank": 104
				},
				{
					"id": "76561198178463831",
					"name": "解说小海",
					"role": "student",
					"delta": -7.5,
					"games": 12,
					"wins": 3,
					"score": 102.5,
					"rank": 58
				},
				{
					"id": "76561198320687010",
					"name": "小铅笔",
					"role": "mid",
					"delta": -7,
					"games": 7,
					"wins": 1,
					"score": 94,
					"rank": 97
				},
				{
					"id": "76561198351689216",
					"name": "TK",
					"role": "senior",
					"delta": -6.5,
					"games": 9,
					"wins": 2,
					"score": 96.5,
					"rank": 88
				},
				{
					"id": "76561198105474922",
					"name": "折枝狐狸",
					"role": "student",
					"delta": -5.5,
					"games": 13,
					"wins": 4,
					"score": 97.5,
					"rank": 84
				},
				{
					"id": "76561198094396953",
					"name": "爱丝艾芙",
					"role": "student",
					"delta": -4.5,
					"games": 10,
					"wins": 3,
					"score": 93,
					"rank": 98
				},
				{
					"id": "76561198049637316",
					"name": "谢彬",
					"role": "mid",
					"delta": -4.5,
					"games": 3,
					"wins": 0,
					"score": 98,
					"rank": 82
				},
				{
					"id": "76561198329731900",
					"name": "阿芳",
					"role": "student",
					"delta": -4.5,
					"games": 10,
					"wins": 3,
					"score": 103,
					"rank": 55
				},
				{
					"id": "76561198067128891",
					"name": "maybe",
					"role": "senior",
					"delta": -4,
					"games": 5,
					"wins": 1,
					"score": 110,
					"rank": 29
				},
				{
					"id": "76561198068647788",
					"name": "sylar",
					"role": "mid",
					"delta": -3.5,
					"games": 7,
					"wins": 2,
					"score": 104,
					"rank": 50
				},
				{
					"id": "76561199226831858",
					"name": "林九鸽",
					"role": "student",
					"delta": -3.5,
					"games": 14,
					"wins": 5,
					"score": 104.5,
					"rank": 47
				},
				{
					"id": "76561198099747667",
					"name": "棋迷",
					"role": "student",
					"delta": -3,
					"games": 9,
					"wins": 3,
					"score": 95.5,
					"rank": 92
				},
				{
					"id": "76561198316053183",
					"name": "沉默整个宇宙",
					"role": "student",
					"delta": -3,
					"games": 9,
					"wins": 3,
					"score": 91,
					"rank": 102
				},
				{
					"id": "76561198101137412",
					"name": "电竞迟小超",
					"role": "student",
					"delta": -3,
					"games": 9,
					"wins": 3,
					"score": 98,
					"rank": 80
				},
				{
					"id": "76561198093744914",
					"name": "预言家",
					"role": "student",
					"delta": -3,
					"games": 9,
					"wins": 3,
					"score": 95,
					"rank": 94
				},
				{
					"id": "76561199211346007",
					"name": "Vv是蔚蔚",
					"role": "student",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 96.5,
					"rank": 89
				},
				{
					"id": "76561198128294443",
					"name": "flyfly",
					"role": "senior",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 96,
					"rank": 91
				},
				{
					"id": "76561198180878770",
					"name": "张子豪",
					"role": "student",
					"delta": -2,
					"games": 6,
					"wins": 2,
					"score": 98,
					"rank": 83
				},
				{
					"id": "76561198326318571",
					"name": "斗鸡",
					"role": "student",
					"delta": -2,
					"games": 6,
					"wins": 2,
					"score": 96,
					"rank": 90
				},
				{
					"id": "76561198103102185",
					"name": "蛋饼",
					"role": "mid",
					"delta": -2,
					"games": 13,
					"wins": 5,
					"score": 105,
					"rank": 45
				},
				{
					"id": "76561198048774243",
					"name": "hao",
					"role": "mid",
					"delta": -1.5,
					"games": 8,
					"wins": 3,
					"score": 110.5,
					"rank": 28
				},
				{
					"id": "76561199022765223",
					"name": "sed",
					"role": "student",
					"delta": -1.5,
					"games": 15,
					"wins": 6,
					"score": 92,
					"rank": 100
				},
				{
					"id": "76561199016981126",
					"name": "小野酱ww",
					"role": "student",
					"delta": -1.5,
					"games": 8,
					"wins": 3,
					"score": 95,
					"rank": 96
				},
				{
					"id": "76561198355144928",
					"name": "艾斯yoona",
					"role": "senior",
					"delta": -1.5,
					"games": 8,
					"wins": 3,
					"score": 102,
					"rank": 63
				},
				{
					"id": "76561198330156474",
					"name": "陈怀安_Aaa",
					"role": "student",
					"delta": -1.5,
					"games": 8,
					"wins": 3,
					"score": 108,
					"rank": 36
				},
				{
					"id": "76561198098482660",
					"name": "九朵",
					"role": "student",
					"delta": -1,
					"games": 10,
					"wins": 4,
					"score": 101,
					"rank": 65
				},
				{
					"id": "76561198096443438",
					"name": "圣子华炼",
					"role": "senior",
					"delta": -1,
					"games": 10,
					"wins": 4,
					"score": 87.5,
					"rank": 103
				},
				{
					"id": "76561198097267276",
					"name": "驴哥",
					"role": "student",
					"delta": -1,
					"games": 10,
					"wins": 4,
					"score": 105.5,
					"rank": 42
				},
				{
					"id": "76561198141235160",
					"name": "南枫",
					"role": "student",
					"delta": -0.5,
					"games": 5,
					"wins": 2,
					"score": 105.5,
					"rank": 43
				},
				{
					"id": "76561198939687904",
					"name": "宝哥",
					"role": "student",
					"delta": -0.5,
					"games": 12,
					"wins": 5,
					"score": 99,
					"rank": 76
				},
				{
					"id": "76561199118948427",
					"name": "小一",
					"role": "student",
					"delta": -0.5,
					"games": 5,
					"wins": 2,
					"score": 99.5,
					"rank": 75
				},
				{
					"id": "76561198061944707",
					"name": "小刘",
					"role": "mid",
					"delta": -0.5,
					"games": 12,
					"wins": 5,
					"score": 98,
					"rank": 79
				},
				{
					"id": "76561198987356401",
					"name": "果小果是个弟弟",
					"role": "student",
					"delta": -0.5,
					"games": 12,
					"wins": 5,
					"score": 109.5,
					"rank": 31
				}
			]
		},
		"redblack": {
			"red": [
				{
					"id": "76561198047850023",
					"name": "小黑",
					"role": "student",
					"delta": 16.5,
					"games": 10,
					"wins": 9,
					"score": 120,
					"rank": 5
				},
				{
					"id": "76561198141930916",
					"name": "icon",
					"role": "student",
					"delta": 15.5,
					"games": 13,
					"wins": 10,
					"score": 116,
					"rank": 10
				},
				{
					"id": "76561198069219170",
					"name": "留恋",
					"role": "student",
					"delta": 14,
					"games": 14,
					"wins": 10,
					"score": 117.5,
					"rank": 7
				}
			],
			"black": [
				{
					"id": "76561199030672947",
					"name": "朝朝",
					"role": "student",
					"delta": -12.5,
					"games": 13,
					"wins": 2,
					"score": 92,
					"rank": 101
				},
				{
					"id": "76561198368622514",
					"name": "白一飞",
					"role": "student",
					"delta": -10.5,
					"games": 14,
					"wins": 3,
					"score": 92.5,
					"rank": 99
				},
				{
					"id": "76561198103862360",
					"name": "Swan♥",
					"role": "student",
					"delta": -10.5,
					"games": 7,
					"wins": 0,
					"score": 101,
					"rank": 67
				}
			]
		},
		"records": [
			{
				"label": "最高人头",
				"value": "113",
				"sub": "天辉 65 : 48 夜魇"
			},
			{
				"label": "最大分差",
				"value": "34",
				"sub": "天辉 9 : 43 夜魇"
			},
			{
				"label": "最长对局",
				"value": "82:55",
				"sub": "天辉 65 : 48 夜魇"
			},
			{
				"label": "最短对局",
				"value": "31:41",
				"sub": "天辉 4 : 30 夜魇"
			},
			{
				"label": "独孤求败",
				"value": "4 人",
				"sub": "xxs · 哈力栗 · 林加德bot · 马飞飞"
			},
			{
				"label": "一胜难求",
				"value": "3 人",
				"sub": "Swan♥ · 正能量男孩wzy · 谢彬"
			}
		],
		"topHeroes": [
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 52,
				"wins": 24,
				"rate": 46.2
			},
			{
				"heroId": 29,
				"name": "巫医",
				"games": 43,
				"wins": 25,
				"rate": 58.1
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 34,
				"wins": 13,
				"rate": 38.2
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 30,
				"wins": 16,
				"rate": 53.3
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 30,
				"wins": 14,
				"rate": 46.7
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 29,
				"wins": 16,
				"rate": 55.2
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 26,
				"wins": 11,
				"rate": 42.3
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 26,
				"wins": 8,
				"rate": 30.8
			},
			{
				"heroId": 124,
				"name": "百戏大王",
				"games": 25,
				"wins": 13,
				"rate": 52
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 22,
				"wins": 14,
				"rate": 63.6
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 20,
				"wins": 10,
				"rate": 50
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 19,
				"wins": 11,
				"rate": 57.9
			}
		],
		"extrema": {
			"maxKills": {
				"id": 8600000192,
				"radiant": 65,
				"dire": 48,
				"total": 113
			},
			"maxMargin": {
				"id": 8600000157,
				"radiant": 9,
				"dire": 43,
				"margin": 34
			},
			"longest": {
				"id": 8600000192,
				"durationSec": 4975
			},
			"shortest": null
		}
	},
	{
		"date": "2026-12-30",
		"phaseLabel": "第 2 比赛日",
		"dayIndex": 2,
		"hasData": true,
		"summary": {
			"games": 85,
			"decided": 85,
			"draws": 0,
			"kills": 4801,
			"avgDuration": 3196,
			"radiantWins": 50,
			"direWins": 35
		},
		"movers": {
			"up": [
				{
					"id": "76561198840251113",
					"name": "狗哥",
					"role": "student",
					"delta": 16,
					"games": 8,
					"wins": 8,
					"score": 128.5,
					"rank": 1
				},
				{
					"id": "76561198067128891",
					"name": "maybe",
					"role": "senior",
					"delta": 14,
					"games": 14,
					"wins": 10,
					"score": 110,
					"rank": 29
				},
				{
					"id": "76561198987356401",
					"name": "果小果是个弟弟",
					"role": "student",
					"delta": 12.5,
					"games": 15,
					"wins": 10,
					"score": 109.5,
					"rank": 31
				},
				{
					"id": "76561198194150946",
					"name": "目黑川",
					"role": "student",
					"delta": 12,
					"games": 6,
					"wins": 6,
					"score": 119,
					"rank": 6
				},
				{
					"id": "76561198103862360",
					"name": "Swan♥",
					"role": "student",
					"delta": 11,
					"games": 9,
					"wins": 7,
					"score": 101,
					"rank": 67
				},
				{
					"id": "76561198096592850",
					"name": "就是锐Ray",
					"role": "student",
					"delta": 10,
					"games": 12,
					"wins": 8,
					"score": 114,
					"rank": 16
				},
				{
					"id": "76561198048774243",
					"name": "hao",
					"role": "mid",
					"delta": 9.5,
					"games": 10,
					"wins": 7,
					"score": 110.5,
					"rank": 28
				},
				{
					"id": "76561198103102185",
					"name": "蛋饼",
					"role": "mid",
					"delta": 9.5,
					"games": 10,
					"wins": 7,
					"score": 105,
					"rank": 45
				},
				{
					"id": "76561198371079398",
					"name": "骇客",
					"role": "student",
					"delta": 9.5,
					"games": 10,
					"wins": 7,
					"score": 123.5,
					"rank": 2
				},
				{
					"id": "76561198090224486",
					"name": "xxs",
					"role": "senior",
					"delta": 8.5,
					"games": 6,
					"wins": 5,
					"score": 115.5,
					"rank": 12
				},
				{
					"id": "76561198127292989",
					"name": "汐湲是小考拉",
					"role": "student",
					"delta": 8,
					"games": 4,
					"wins": 4,
					"score": 114.5,
					"rank": 14
				},
				{
					"id": "76561198042593402",
					"name": "faith",
					"role": "mid",
					"delta": 7.5,
					"games": 9,
					"wins": 6,
					"score": 114,
					"rank": 18
				},
				{
					"id": "76561198814345769",
					"name": "小菡菡",
					"role": "student",
					"delta": 7.5,
					"games": 9,
					"wins": 6,
					"score": 109,
					"rank": 32
				},
				{
					"id": "76561198860450819",
					"name": "牙牙",
					"role": "student",
					"delta": 7.5,
					"games": 9,
					"wins": 6,
					"score": 103.5,
					"rank": 52
				},
				{
					"id": "76561198050403391",
					"name": "zhou",
					"role": "mid",
					"delta": 7,
					"games": 14,
					"wins": 8,
					"score": 121,
					"rank": 4
				},
				{
					"id": "76561199029542255",
					"name": "一只蘇l",
					"role": "student",
					"delta": 7,
					"games": 7,
					"wins": 5,
					"score": 113,
					"rank": 19
				},
				{
					"id": "76561199226831858",
					"name": "林九鸽",
					"role": "student",
					"delta": 7,
					"games": 14,
					"wins": 8,
					"score": 104.5,
					"rank": 47
				},
				{
					"id": "76561198330156474",
					"name": "陈怀安_Aaa",
					"role": "student",
					"delta": 7,
					"games": 7,
					"wins": 5,
					"score": 108,
					"rank": 36
				},
				{
					"id": "76561198368622514",
					"name": "白一飞",
					"role": "student",
					"delta": 6.5,
					"games": 12,
					"wins": 7,
					"score": 92.5,
					"rank": 99
				},
				{
					"id": "76561198097267276",
					"name": "驴哥",
					"role": "student",
					"delta": 6.5,
					"games": 5,
					"wins": 4,
					"score": 105.5,
					"rank": 42
				},
				{
					"id": "76561198141235160",
					"name": "南枫",
					"role": "student",
					"delta": 6,
					"games": 10,
					"wins": 6,
					"score": 105.5,
					"rank": 43
				},
				{
					"id": "76561199030672947",
					"name": "朝朝",
					"role": "student",
					"delta": 6,
					"games": 10,
					"wins": 6,
					"score": 92,
					"rank": 101
				},
				{
					"id": "76561198069219170",
					"name": "留恋",
					"role": "student",
					"delta": 6,
					"games": 10,
					"wins": 6,
					"score": 117.5,
					"rank": 7
				},
				{
					"id": "76561198096434531",
					"name": "杰出",
					"role": "student",
					"delta": 5.5,
					"games": 8,
					"wins": 5,
					"score": 111,
					"rank": 27
				},
				{
					"id": "76561198329731900",
					"name": "阿芳",
					"role": "student",
					"delta": 5.5,
					"games": 8,
					"wins": 5,
					"score": 103,
					"rank": 55
				},
				{
					"id": "76561198061960890",
					"name": "fy",
					"role": "senior",
					"delta": 5,
					"games": 6,
					"wins": 4,
					"score": 111,
					"rank": 25
				},
				{
					"id": "76561198068647788",
					"name": "sylar",
					"role": "mid",
					"delta": 5,
					"games": 6,
					"wins": 4,
					"score": 104,
					"rank": 50
				},
				{
					"id": "76561198100837535",
					"name": "林仔",
					"role": "mid",
					"delta": 5,
					"games": 13,
					"wins": 7,
					"score": 116.5,
					"rank": 8
				},
				{
					"id": "76561198178463831",
					"name": "解说小海",
					"role": "student",
					"delta": 5,
					"games": 13,
					"wins": 7,
					"score": 102.5,
					"rank": 58
				},
				{
					"id": "76561198156759581",
					"name": "AQ",
					"role": "senior",
					"delta": 4.5,
					"games": 11,
					"wins": 6,
					"score": 114,
					"rank": 17
				},
				{
					"id": "76561198253437064",
					"name": "StopSlander",
					"role": "student",
					"delta": 4.5,
					"games": 11,
					"wins": 6,
					"score": 111.5,
					"rank": 23
				},
				{
					"id": "76561198064657097",
					"name": "tzy",
					"role": "mid",
					"delta": 4.5,
					"games": 11,
					"wins": 6,
					"score": 121.5,
					"rank": 3
				},
				{
					"id": "76561198098482660",
					"name": "九朵",
					"role": "student",
					"delta": 4.5,
					"games": 11,
					"wins": 6,
					"score": 101,
					"rank": 65
				},
				{
					"id": "76561198204102075",
					"name": "哈力栗",
					"role": "student",
					"delta": 4.5,
					"games": 4,
					"wins": 3,
					"score": 114.5,
					"rank": 15
				},
				{
					"id": "76561198355144928",
					"name": "艾斯yoona",
					"role": "senior",
					"delta": 4.5,
					"games": 4,
					"wins": 3,
					"score": 102,
					"rank": 63
				},
				{
					"id": "76561198055004575",
					"name": "chalice",
					"role": "senior",
					"delta": 4,
					"games": 9,
					"wins": 5,
					"score": 105.5,
					"rank": 41
				},
				{
					"id": "76561198162483696",
					"name": "emo",
					"role": "senior",
					"delta": 4,
					"games": 9,
					"wins": 5,
					"score": 111,
					"rank": 24
				},
				{
					"id": "76561198047850023",
					"name": "小黑",
					"role": "student",
					"delta": 4,
					"games": 9,
					"wins": 5,
					"score": 120,
					"rank": 5
				},
				{
					"id": "76561198326318571",
					"name": "斗鸡",
					"role": "student",
					"delta": 4,
					"games": 9,
					"wins": 5,
					"score": 96,
					"rank": 90
				},
				{
					"id": "76561198049637316",
					"name": "谢彬",
					"role": "mid",
					"delta": 4,
					"games": 9,
					"wins": 5,
					"score": 98,
					"rank": 82
				},
				{
					"id": "76561198116340418",
					"name": "弥海砂c",
					"role": "student",
					"delta": 3.5,
					"games": 7,
					"wins": 4,
					"score": 110,
					"rank": 30
				},
				{
					"id": "76561198141216409",
					"name": "白仔",
					"role": "student",
					"delta": 3.5,
					"games": 14,
					"wins": 7,
					"score": 102.5,
					"rank": 60
				},
				{
					"id": "76561199031788100",
					"name": "B站_阿烟Ayann",
					"role": "student",
					"delta": 3,
					"games": 5,
					"wins": 3,
					"score": 105,
					"rank": 46
				},
				{
					"id": "76561198086791602",
					"name": "三酒OuO",
					"role": "student",
					"delta": 3,
					"games": 5,
					"wins": 3,
					"score": 112.5,
					"rank": 21
				},
				{
					"id": "76561198072367112",
					"name": "塔莉娅",
					"role": "student",
					"delta": 3,
					"games": 12,
					"wins": 6,
					"score": 116.5,
					"rank": 9
				},
				{
					"id": "76561198330054295",
					"name": "小蝴蝶",
					"role": "student",
					"delta": 3,
					"games": 12,
					"wins": 6,
					"score": 100.5,
					"rank": 69
				},
				{
					"id": "76561199526880046",
					"name": "猫猫栗大王",
					"role": "student",
					"delta": 3,
					"games": 5,
					"wins": 3,
					"score": 103.5,
					"rank": 53
				},
				{
					"id": "76561198346145629",
					"name": "叶知秋",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 103,
					"rank": 57
				},
				{
					"id": "76561199112411869",
					"name": "奥特馒",
					"role": "student",
					"delta": 2.5,
					"games": 10,
					"wins": 5,
					"score": 108,
					"rank": 35
				},
				{
					"id": "76561198821306102",
					"name": "小胡",
					"role": "student",
					"delta": 2.5,
					"games": 10,
					"wins": 5,
					"score": 112,
					"rank": 22
				},
				{
					"id": "76561198047050252",
					"name": "老陈",
					"role": "student",
					"delta": 2.5,
					"games": 10,
					"wins": 5,
					"score": 115.5,
					"rank": 11
				},
				{
					"id": "76561198351689216",
					"name": "TK",
					"role": "senior",
					"delta": 2,
					"games": 1,
					"wins": 1,
					"score": 96.5,
					"rank": 88
				},
				{
					"id": "76561198099747667",
					"name": "棋迷",
					"role": "student",
					"delta": 2,
					"games": 15,
					"wins": 7,
					"score": 95.5,
					"rank": 92
				},
				{
					"id": "76561198450615245",
					"name": "艾琳",
					"role": "student",
					"delta": 2,
					"games": 8,
					"wins": 4,
					"score": 102.5,
					"rank": 61
				},
				{
					"id": "76561198148609477",
					"name": "阿雅",
					"role": "student",
					"delta": 2,
					"games": 8,
					"wins": 4,
					"score": 103,
					"rank": 56
				},
				{
					"id": "76561198084944205",
					"name": "just",
					"role": "senior",
					"delta": 1.5,
					"games": 6,
					"wins": 3,
					"score": 111,
					"rank": 26
				},
				{
					"id": "76561198314582302",
					"name": "小时走神了",
					"role": "student",
					"delta": 1.5,
					"games": 6,
					"wins": 3,
					"score": 104.5,
					"rank": 48
				},
				{
					"id": "76561198097188123",
					"name": "白也想开Rs7",
					"role": "senior",
					"delta": 1.5,
					"games": 6,
					"wins": 3,
					"score": 100.5,
					"rank": 72
				},
				{
					"id": "76561198061944707",
					"name": "小刘",
					"role": "mid",
					"delta": 1,
					"games": 11,
					"wins": 5,
					"score": 98,
					"rank": 79
				},
				{
					"id": "76561198320687010",
					"name": "小铅笔",
					"role": "mid",
					"delta": 1,
					"games": 4,
					"wins": 2,
					"score": 94,
					"rank": 97
				},
				{
					"id": "76561198317196270",
					"name": "NO总",
					"role": "student",
					"delta": 0.5,
					"games": 9,
					"wins": 4,
					"score": 102.5,
					"rank": 59
				},
				{
					"id": "76561198815594872",
					"name": "doinb",
					"role": "student",
					"delta": 0.5,
					"games": 9,
					"wins": 4,
					"score": 103,
					"rank": 54
				},
				{
					"id": "76561198327605210",
					"name": "圣暮冬",
					"role": "student",
					"delta": 0.5,
					"games": 9,
					"wins": 4,
					"score": 108,
					"rank": 34
				},
				{
					"id": "76561198423101682",
					"name": "小300",
					"role": "student",
					"delta": 0.5,
					"games": 2,
					"wins": 1,
					"score": 100.5,
					"rank": 73
				},
				{
					"id": "76561198105474922",
					"name": "折枝狐狸",
					"role": "student",
					"delta": 0.5,
					"games": 9,
					"wins": 4,
					"score": 97.5,
					"rank": 84
				}
			],
			"down": [
				{
					"id": "76561198051157922",
					"name": "longdd",
					"role": "mid",
					"delta": -14,
					"games": 14,
					"wins": 2,
					"score": 97,
					"rank": 85
				},
				{
					"id": "76561199022765223",
					"name": "sed",
					"role": "student",
					"delta": -9,
					"games": 13,
					"wins": 3,
					"score": 92,
					"rank": 100
				},
				{
					"id": "76561198096443438",
					"name": "圣子华炼",
					"role": "senior",
					"delta": -9,
					"games": 13,
					"wins": 3,
					"score": 87.5,
					"rank": 103
				},
				{
					"id": "76561198064914641",
					"name": "正能量男孩wzy",
					"role": "senior",
					"delta": -8.5,
					"games": 8,
					"wins": 1,
					"score": 82.5,
					"rank": 104
				},
				{
					"id": "76561198142644856",
					"name": "Ero",
					"role": "student",
					"delta": -8,
					"games": 10,
					"wins": 2,
					"score": 95,
					"rank": 95
				},
				{
					"id": "76561198333831974",
					"name": "林加德bot",
					"role": "student",
					"delta": -7.5,
					"games": 5,
					"wins": 0,
					"score": 101,
					"rank": 68
				},
				{
					"id": "76561198101137412",
					"name": "电竞迟小超",
					"role": "student",
					"delta": -7,
					"games": 7,
					"wins": 1,
					"score": 98,
					"rank": 80
				},
				{
					"id": "76561198113556287",
					"name": "尤娜",
					"role": "student",
					"delta": -6,
					"games": 4,
					"wins": 0,
					"score": 98,
					"rank": 81
				},
				{
					"id": "76561198435302155",
					"name": "甜瓜",
					"role": "student",
					"delta": -6,
					"games": 4,
					"wins": 0,
					"score": 99,
					"rank": 77
				},
				{
					"id": "76561199016981126",
					"name": "小野酱ww",
					"role": "student",
					"delta": -3.5,
					"games": 7,
					"wins": 2,
					"score": 95,
					"rank": 96
				},
				{
					"id": "76561198156121089",
					"name": "tyf唐亦风",
					"role": "student",
					"delta": -3,
					"games": 9,
					"wins": 3,
					"score": 99.5,
					"rank": 74
				},
				{
					"id": "76561198316053183",
					"name": "沉默整个宇宙",
					"role": "student",
					"delta": -3,
					"games": 9,
					"wins": 3,
					"score": 91,
					"rank": 102
				},
				{
					"id": "76561198099398638",
					"name": "风咒",
					"role": "student",
					"delta": -3,
					"games": 9,
					"wins": 3,
					"score": 106,
					"rank": 40
				},
				{
					"id": "76561198073971421",
					"name": "zsmj",
					"role": "mid",
					"delta": -2.5,
					"games": 11,
					"wins": 4,
					"score": 101.5,
					"rank": 64
				},
				{
					"id": "76561199016976357",
					"name": "小琳达",
					"role": "student",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 100.5,
					"rank": 71
				},
				{
					"id": "76561198320380006",
					"name": "湫汲",
					"role": "senior",
					"delta": -2.5,
					"games": 11,
					"wins": 4,
					"score": 100.5,
					"rank": 70
				},
				{
					"id": "76561198094396953",
					"name": "爱丝艾芙",
					"role": "student",
					"delta": -2.5,
					"games": 11,
					"wins": 4,
					"score": 93,
					"rank": 98
				},
				{
					"id": "76561198093744914",
					"name": "预言家",
					"role": "student",
					"delta": -2.5,
					"games": 11,
					"wins": 4,
					"score": 95,
					"rank": 94
				},
				{
					"id": "76561198069346783",
					"name": "820邹倚天",
					"role": "student",
					"delta": -2,
					"games": 6,
					"wins": 2,
					"score": 97,
					"rank": 87
				},
				{
					"id": "76561198141930916",
					"name": "icon",
					"role": "student",
					"delta": -2,
					"games": 13,
					"wins": 5,
					"score": 116,
					"rank": 10
				},
				{
					"id": "76561198107026482",
					"name": "顾非池",
					"role": "student",
					"delta": -2,
					"games": 13,
					"wins": 5,
					"score": 108.5,
					"rank": 33
				},
				{
					"id": "76561198146229334",
					"name": "K9",
					"role": "mid",
					"delta": -1.5,
					"games": 8,
					"wins": 3,
					"score": 98.5,
					"rank": 78
				},
				{
					"id": "76561198128294443",
					"name": "flyfly",
					"role": "senior",
					"delta": -1.5,
					"games": 1,
					"wins": 0,
					"score": 96,
					"rank": 91
				},
				{
					"id": "76561198099691180",
					"name": "卡卡西kkx",
					"role": "student",
					"delta": -1.5,
					"games": 8,
					"wins": 3,
					"score": 102,
					"rank": 62
				},
				{
					"id": "76561198425402901",
					"name": "洛宝",
					"role": "student",
					"delta": -1.5,
					"games": 1,
					"wins": 0,
					"score": 95.5,
					"rank": 93
				},
				{
					"id": "76561199211346007",
					"name": "Vv是蔚蔚",
					"role": "student",
					"delta": -1,
					"games": 3,
					"wins": 1,
					"score": 96.5,
					"rank": 89
				},
				{
					"id": "76561198050310737",
					"name": "YYF",
					"role": "mid",
					"delta": -1,
					"games": 10,
					"wins": 4,
					"score": 101,
					"rank": 66
				},
				{
					"id": "76561199275773948",
					"name": "煊宝",
					"role": "student",
					"delta": -1,
					"games": 10,
					"wins": 4,
					"score": 115,
					"rank": 13
				},
				{
					"id": "76561198939687904",
					"name": "宝哥",
					"role": "student",
					"delta": -0.5,
					"games": 12,
					"wins": 5,
					"score": 99,
					"rank": 76
				},
				{
					"id": "76561198049970506",
					"name": "炸毛张",
					"role": "student",
					"delta": -0.5,
					"games": 12,
					"wins": 5,
					"score": 104,
					"rank": 49
				},
				{
					"id": "76561198823411641",
					"name": "蛋糕",
					"role": "student",
					"delta": -0.5,
					"games": 5,
					"wins": 2,
					"score": 108,
					"rank": 37
				}
			]
		},
		"redblack": {
			"red": [
				{
					"id": "76561198840251113",
					"name": "狗哥",
					"role": "student",
					"delta": 16,
					"games": 8,
					"wins": 8,
					"score": 128.5,
					"rank": 1
				},
				{
					"id": "76561198067128891",
					"name": "maybe",
					"role": "senior",
					"delta": 14,
					"games": 14,
					"wins": 10,
					"score": 110,
					"rank": 29
				},
				{
					"id": "76561198987356401",
					"name": "果小果是个弟弟",
					"role": "student",
					"delta": 12.5,
					"games": 15,
					"wins": 10,
					"score": 109.5,
					"rank": 31
				}
			],
			"black": [
				{
					"id": "76561198051157922",
					"name": "longdd",
					"role": "mid",
					"delta": -14,
					"games": 14,
					"wins": 2,
					"score": 97,
					"rank": 85
				},
				{
					"id": "76561199022765223",
					"name": "sed",
					"role": "student",
					"delta": -9,
					"games": 13,
					"wins": 3,
					"score": 92,
					"rank": 100
				},
				{
					"id": "76561198096443438",
					"name": "圣子华炼",
					"role": "senior",
					"delta": -9,
					"games": 13,
					"wins": 3,
					"score": 87.5,
					"rank": 103
				}
			]
		},
		"records": [
			{
				"label": "最高人头",
				"value": "105",
				"sub": "天辉 49 : 56 夜魇"
			},
			{
				"label": "最大分差",
				"value": "37",
				"sub": "天辉 53 : 16 夜魇"
			},
			{
				"label": "最长对局",
				"value": "92:52",
				"sub": "天辉 37 : 41 夜魇"
			},
			{
				"label": "最短对局",
				"value": "34:15",
				"sub": "天辉 11 : 32 夜魇"
			},
			{
				"label": "独孤求败",
				"value": "3 人",
				"sub": "狗哥 · 目黑川 · 汐湲是小考拉"
			},
			{
				"label": "一胜难求",
				"value": "3 人",
				"sub": "林加德bot · 尤娜 · 甜瓜"
			}
		],
		"topHeroes": [
			{
				"heroId": 29,
				"name": "巫医",
				"games": 46,
				"wins": 24,
				"rate": 52.2
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 44,
				"wins": 25,
				"rate": 56.8
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 39,
				"wins": 24,
				"rate": 61.5
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 32,
				"wins": 14,
				"rate": 43.8
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 28,
				"wins": 17,
				"rate": 60.7
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 28,
				"wins": 12,
				"rate": 42.9
			},
			{
				"heroId": 12,
				"name": "撼地者",
				"games": 23,
				"wins": 11,
				"rate": 47.8
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 21,
				"wins": 14,
				"rate": 66.7
			},
			{
				"heroId": 47,
				"name": "龙骑士",
				"games": 21,
				"wins": 11,
				"rate": 52.4
			},
			{
				"heroId": 66,
				"name": "末日使者",
				"games": 20,
				"wins": 13,
				"rate": 65
			},
			{
				"heroId": 114,
				"name": "邪影芳灵",
				"games": 20,
				"wins": 8,
				"rate": 40
			},
			{
				"heroId": 37,
				"name": "痛苦女王",
				"games": 17,
				"wins": 7,
				"rate": 41.2
			}
		],
		"extrema": {
			"maxKills": {
				"id": 8600000274,
				"radiant": 49,
				"dire": 56,
				"total": 105
			},
			"maxMargin": {
				"id": 8600000234,
				"radiant": 53,
				"dire": 16,
				"margin": 37
			},
			"longest": {
				"id": 8600000242,
				"durationSec": 5572
			},
			"shortest": null
		}
	},
	{
		"date": "2026-12-31",
		"phaseLabel": "第 3 比赛日",
		"dayIndex": 3,
		"hasData": true,
		"summary": {
			"games": 27,
			"decided": 27,
			"draws": 0,
			"kills": 1409,
			"avgDuration": 3359,
			"radiantWins": 15,
			"direWins": 12
		},
		"movers": {
			"up": [
				{
					"id": "76561198086791602",
					"name": "三酒OuO",
					"role": "student",
					"delta": 8,
					"games": 4,
					"wins": 4,
					"score": 112.5,
					"rank": 21
				},
				{
					"id": "76561198101137412",
					"name": "电竞迟小超",
					"role": "student",
					"delta": 8,
					"games": 4,
					"wins": 4,
					"score": 98,
					"rank": 80
				},
				{
					"id": "76561198100837535",
					"name": "林仔",
					"role": "mid",
					"delta": 6.5,
					"games": 5,
					"wins": 4,
					"score": 116.5,
					"rank": 8
				},
				{
					"id": "76561198840251113",
					"name": "狗哥",
					"role": "student",
					"delta": 6.5,
					"games": 5,
					"wins": 4,
					"score": 128.5,
					"rank": 1
				},
				{
					"id": "76561198184077251",
					"name": "赤小兔",
					"role": "student",
					"delta": 6,
					"games": 3,
					"wins": 3,
					"score": 108,
					"rank": 38
				},
				{
					"id": "76561198371079398",
					"name": "骇客",
					"role": "student",
					"delta": 6,
					"games": 3,
					"wins": 3,
					"score": 123.5,
					"rank": 2
				},
				{
					"id": "76561198178463831",
					"name": "解说小海",
					"role": "student",
					"delta": 5,
					"games": 6,
					"wins": 4,
					"score": 102.5,
					"rank": 58
				},
				{
					"id": "76561198156759581",
					"name": "AQ",
					"role": "senior",
					"delta": 4.5,
					"games": 4,
					"wins": 3,
					"score": 114,
					"rank": 17
				},
				{
					"id": "76561198064657097",
					"name": "tzy",
					"role": "mid",
					"delta": 4.5,
					"games": 4,
					"wins": 3,
					"score": 121.5,
					"rank": 3
				},
				{
					"id": "76561198327605210",
					"name": "圣暮冬",
					"role": "student",
					"delta": 4.5,
					"games": 4,
					"wins": 3,
					"score": 108,
					"rank": 34
				},
				{
					"id": "76561199275773948",
					"name": "煊宝",
					"role": "student",
					"delta": 4.5,
					"games": 4,
					"wins": 3,
					"score": 115,
					"rank": 13
				},
				{
					"id": "76561198099398638",
					"name": "风咒",
					"role": "student",
					"delta": 4.5,
					"games": 4,
					"wins": 3,
					"score": 106,
					"rank": 40
				},
				{
					"id": "76561199112411869",
					"name": "奥特馒",
					"role": "student",
					"delta": 4,
					"games": 2,
					"wins": 2,
					"score": 108,
					"rank": 35
				},
				{
					"id": "76561198823411641",
					"name": "蛋糕",
					"role": "student",
					"delta": 4,
					"games": 2,
					"wins": 2,
					"score": 108,
					"rank": 37
				},
				{
					"id": "76561198107026482",
					"name": "顾非池",
					"role": "student",
					"delta": 3.5,
					"games": 7,
					"wins": 4,
					"score": 108.5,
					"rank": 33
				},
				{
					"id": "76561198253437064",
					"name": "StopSlander",
					"role": "student",
					"delta": 3,
					"games": 5,
					"wins": 3,
					"score": 111.5,
					"rank": 23
				},
				{
					"id": "76561198050403391",
					"name": "zhou",
					"role": "mid",
					"delta": 3,
					"games": 5,
					"wins": 3,
					"score": 121,
					"rank": 4
				},
				{
					"id": "76561198061960890",
					"name": "fy",
					"role": "senior",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 111,
					"rank": 25
				},
				{
					"id": "76561198048774243",
					"name": "hao",
					"role": "mid",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 110.5,
					"rank": 28
				},
				{
					"id": "76561198141930916",
					"name": "icon",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 116,
					"rank": 10
				},
				{
					"id": "76561198084944205",
					"name": "just",
					"role": "senior",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 111,
					"rank": 26
				},
				{
					"id": "76561199022765223",
					"name": "sed",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 92,
					"rank": 100
				},
				{
					"id": "76561198068647788",
					"name": "sylar",
					"role": "mid",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 104,
					"rank": 50
				},
				{
					"id": "76561198073971421",
					"name": "zsmj",
					"role": "mid",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 101.5,
					"rank": 64
				},
				{
					"id": "76561199029542255",
					"name": "一只蘇l",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 113,
					"rank": 19
				},
				{
					"id": "76561198821306102",
					"name": "小胡",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 112,
					"rank": 22
				},
				{
					"id": "76561198105474922",
					"name": "折枝狐狸",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 97.5,
					"rank": 84
				},
				{
					"id": "76561198711072662",
					"name": "清清清清倾",
					"role": "senior",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 105.5,
					"rank": 44
				},
				{
					"id": "76561198320380006",
					"name": "湫汲",
					"role": "senior",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 100.5,
					"rank": 70
				},
				{
					"id": "76561198435302155",
					"name": "甜瓜",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 99,
					"rank": 77
				},
				{
					"id": "76561198047050252",
					"name": "老陈",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 115.5,
					"rank": 11
				},
				{
					"id": "76561198330156474",
					"name": "陈怀安_Aaa",
					"role": "student",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 108,
					"rank": 36
				},
				{
					"id": "76561198090681764",
					"name": "霸气",
					"role": "senior",
					"delta": 2.5,
					"games": 3,
					"wins": 2,
					"score": 113,
					"rank": 20
				},
				{
					"id": "76561199031788100",
					"name": "B站_阿烟Ayann",
					"role": "student",
					"delta": 2,
					"games": 1,
					"wins": 1,
					"score": 105,
					"rank": 46
				},
				{
					"id": "76561198314582302",
					"name": "小时走神了",
					"role": "student",
					"delta": 2,
					"games": 1,
					"wins": 1,
					"score": 104.5,
					"rank": 48
				},
				{
					"id": "76561198113556287",
					"name": "尤娜",
					"role": "student",
					"delta": 2,
					"games": 1,
					"wins": 1,
					"score": 98,
					"rank": 81
				},
				{
					"id": "76561198329731900",
					"name": "阿芳",
					"role": "student",
					"delta": 2,
					"games": 1,
					"wins": 1,
					"score": 103,
					"rank": 55
				},
				{
					"id": "76561198142644856",
					"name": "Ero",
					"role": "student",
					"delta": 1,
					"games": 4,
					"wins": 2,
					"score": 95,
					"rank": 95
				},
				{
					"id": "76561198351689216",
					"name": "TK",
					"role": "senior",
					"delta": 1,
					"games": 4,
					"wins": 2,
					"score": 96.5,
					"rank": 88
				},
				{
					"id": "76561198051157922",
					"name": "longdd",
					"role": "mid",
					"delta": 1,
					"games": 4,
					"wins": 2,
					"score": 97,
					"rank": 85
				},
				{
					"id": "76561198814345769",
					"name": "小菡菡",
					"role": "student",
					"delta": 1,
					"games": 4,
					"wins": 2,
					"score": 109,
					"rank": 32
				},
				{
					"id": "76561199226831858",
					"name": "林九鸽",
					"role": "student",
					"delta": 1,
					"games": 4,
					"wins": 2,
					"score": 104.5,
					"rank": 47
				},
				{
					"id": "76561198049970506",
					"name": "炸毛张",
					"role": "student",
					"delta": 1,
					"games": 4,
					"wins": 2,
					"score": 104,
					"rank": 49
				},
				{
					"id": "76561198317196270",
					"name": "NO总",
					"role": "student",
					"delta": 0.5,
					"games": 2,
					"wins": 1,
					"score": 102.5,
					"rank": 59
				},
				{
					"id": "76561198103862360",
					"name": "Swan♥",
					"role": "student",
					"delta": 0.5,
					"games": 2,
					"wins": 1,
					"score": 101,
					"rank": 67
				},
				{
					"id": "76561198346145629",
					"name": "叶知秋",
					"role": "student",
					"delta": 0.5,
					"games": 2,
					"wins": 1,
					"score": 103,
					"rank": 57
				},
				{
					"id": "76561198072367112",
					"name": "塔莉娅",
					"role": "student",
					"delta": 0.5,
					"games": 2,
					"wins": 1,
					"score": 116.5,
					"rank": 9
				},
				{
					"id": "76561198333831974",
					"name": "林加德bot",
					"role": "student",
					"delta": 0.5,
					"games": 2,
					"wins": 1,
					"score": 101,
					"rank": 68
				},
				{
					"id": "76561198194150946",
					"name": "目黑川",
					"role": "student",
					"delta": 0.5,
					"games": 2,
					"wins": 1,
					"score": 119,
					"rank": 6
				},
				{
					"id": "76561198093744914",
					"name": "预言家",
					"role": "student",
					"delta": 0.5,
					"games": 2,
					"wins": 1,
					"score": 95,
					"rank": 94
				}
			],
			"down": [
				{
					"id": "76561198326318571",
					"name": "斗鸡",
					"role": "student",
					"delta": -6,
					"games": 4,
					"wins": 0,
					"score": 96,
					"rank": 90
				},
				{
					"id": "76561198828193312",
					"name": "猛龙",
					"role": "student",
					"delta": -6,
					"games": 4,
					"wins": 0,
					"score": 97,
					"rank": 86
				},
				{
					"id": "76561198860450819",
					"name": "牙牙",
					"role": "student",
					"delta": -5.5,
					"games": 6,
					"wins": 1,
					"score": 103.5,
					"rank": 52
				},
				{
					"id": "76561198141216409",
					"name": "白仔",
					"role": "student",
					"delta": -4.5,
					"games": 3,
					"wins": 0,
					"score": 102.5,
					"rank": 60
				},
				{
					"id": "76561198099747667",
					"name": "棋迷",
					"role": "student",
					"delta": -3.5,
					"games": 7,
					"wins": 2,
					"score": 95.5,
					"rank": 92
				},
				{
					"id": "76561198368622514",
					"name": "白一飞",
					"role": "student",
					"delta": -3.5,
					"games": 7,
					"wins": 2,
					"score": 92.5,
					"rank": 99
				},
				{
					"id": "76561198090224486",
					"name": "xxs",
					"role": "senior",
					"delta": -3,
					"games": 2,
					"wins": 0,
					"score": 115.5,
					"rank": 12
				},
				{
					"id": "76561198316053183",
					"name": "沉默整个宇宙",
					"role": "student",
					"delta": -3,
					"games": 2,
					"wins": 0,
					"score": 91,
					"rank": 102
				},
				{
					"id": "76561198425402901",
					"name": "洛宝",
					"role": "student",
					"delta": -3,
					"games": 2,
					"wins": 0,
					"score": 95.5,
					"rank": 93
				},
				{
					"id": "76561198098482660",
					"name": "九朵",
					"role": "student",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 101,
					"rank": 65
				},
				{
					"id": "76561198096443438",
					"name": "圣子华炼",
					"role": "senior",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 87.5,
					"rank": 103
				},
				{
					"id": "76561198061944707",
					"name": "小刘",
					"role": "mid",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 98,
					"rank": 79
				},
				{
					"id": "76561198330054295",
					"name": "小蝴蝶",
					"role": "student",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 100.5,
					"rank": 69
				},
				{
					"id": "76561198987356401",
					"name": "果小果是个弟弟",
					"role": "student",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 109.5,
					"rank": 31
				},
				{
					"id": "76561198069219170",
					"name": "留恋",
					"role": "student",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 117.5,
					"rank": 7
				},
				{
					"id": "76561198103102185",
					"name": "蛋饼",
					"role": "mid",
					"delta": -2.5,
					"games": 4,
					"wins": 1,
					"score": 105,
					"rank": 45
				},
				{
					"id": "76561198042593402",
					"name": "faith",
					"role": "mid",
					"delta": -2,
					"games": 6,
					"wins": 2,
					"score": 114,
					"rank": 18
				},
				{
					"id": "76561198099691180",
					"name": "卡卡西kkx",
					"role": "student",
					"delta": -1.5,
					"games": 1,
					"wins": 0,
					"score": 102,
					"rank": 62
				},
				{
					"id": "76561199030672947",
					"name": "朝朝",
					"role": "student",
					"delta": -1.5,
					"games": 1,
					"wins": 0,
					"score": 92,
					"rank": 101
				},
				{
					"id": "76561198096434531",
					"name": "杰出",
					"role": "student",
					"delta": -1.5,
					"games": 1,
					"wins": 0,
					"score": 111,
					"rank": 27
				},
				{
					"id": "76561199526880046",
					"name": "猫猫栗大王",
					"role": "student",
					"delta": -1.5,
					"games": 1,
					"wins": 0,
					"score": 103.5,
					"rank": 53
				},
				{
					"id": "76561198450615245",
					"name": "艾琳",
					"role": "student",
					"delta": -1.5,
					"games": 1,
					"wins": 0,
					"score": 102.5,
					"rank": 61
				},
				{
					"id": "76561198049637316",
					"name": "谢彬",
					"role": "mid",
					"delta": -1.5,
					"games": 1,
					"wins": 0,
					"score": 98,
					"rank": 82
				},
				{
					"id": "76561198148609477",
					"name": "阿雅",
					"role": "student",
					"delta": -1.5,
					"games": 1,
					"wins": 0,
					"score": 103,
					"rank": 56
				},
				{
					"id": "76561198069346783",
					"name": "820邹倚天",
					"role": "student",
					"delta": -1,
					"games": 3,
					"wins": 1,
					"score": 97,
					"rank": 87
				},
				{
					"id": "76561198146229334",
					"name": "K9",
					"role": "mid",
					"delta": -1,
					"games": 3,
					"wins": 1,
					"score": 98.5,
					"rank": 78
				},
				{
					"id": "76561198050310737",
					"name": "YYF",
					"role": "mid",
					"delta": -1,
					"games": 3,
					"wins": 1,
					"score": 101,
					"rank": 66
				},
				{
					"id": "76561198055004575",
					"name": "chalice",
					"role": "senior",
					"delta": -1,
					"games": 3,
					"wins": 1,
					"score": 105.5,
					"rank": 41
				},
				{
					"id": "76561198815594872",
					"name": "doinb",
					"role": "student",
					"delta": -1,
					"games": 3,
					"wins": 1,
					"score": 103,
					"rank": 54
				},
				{
					"id": "76561198097188123",
					"name": "白也想开Rs7",
					"role": "senior",
					"delta": -1,
					"games": 3,
					"wins": 1,
					"score": 100.5,
					"rank": 72
				},
				{
					"id": "76561198355144928",
					"name": "艾斯yoona",
					"role": "senior",
					"delta": -1,
					"games": 3,
					"wins": 1,
					"score": 102,
					"rank": 63
				},
				{
					"id": "76561198047850023",
					"name": "小黑",
					"role": "student",
					"delta": -0.5,
					"games": 5,
					"wins": 2,
					"score": 120,
					"rank": 5
				},
				{
					"id": "76561198096592850",
					"name": "就是锐Ray",
					"role": "student",
					"delta": -0.5,
					"games": 5,
					"wins": 2,
					"score": 114,
					"rank": 16
				}
			]
		},
		"redblack": {
			"red": [
				{
					"id": "76561198086791602",
					"name": "三酒OuO",
					"role": "student",
					"delta": 8,
					"games": 4,
					"wins": 4,
					"score": 112.5,
					"rank": 21
				},
				{
					"id": "76561198101137412",
					"name": "电竞迟小超",
					"role": "student",
					"delta": 8,
					"games": 4,
					"wins": 4,
					"score": 98,
					"rank": 80
				},
				{
					"id": "76561198100837535",
					"name": "林仔",
					"role": "mid",
					"delta": 6.5,
					"games": 5,
					"wins": 4,
					"score": 116.5,
					"rank": 8
				}
			],
			"black": [
				{
					"id": "76561198326318571",
					"name": "斗鸡",
					"role": "student",
					"delta": -6,
					"games": 4,
					"wins": 0,
					"score": 96,
					"rank": 90
				},
				{
					"id": "76561198828193312",
					"name": "猛龙",
					"role": "student",
					"delta": -6,
					"games": 4,
					"wins": 0,
					"score": 97,
					"rank": 86
				},
				{
					"id": "76561198860450819",
					"name": "牙牙",
					"role": "student",
					"delta": -5.5,
					"games": 6,
					"wins": 1,
					"score": 103.5,
					"rank": 52
				}
			]
		},
		"records": [
			{
				"label": "最高人头",
				"value": "90",
				"sub": "天辉 52 : 38 夜魇"
			},
			{
				"label": "最大分差",
				"value": "23",
				"sub": "天辉 45 : 22 夜魇"
			},
			{
				"label": "最长对局",
				"value": "113:20",
				"sub": "天辉 52 : 38 夜魇"
			},
			{
				"label": "最短对局",
				"value": "37:14",
				"sub": "天辉 24 : 4 夜魇"
			},
			{
				"label": "独孤求败",
				"value": "6 人",
				"sub": "三酒OuO · 电竞迟小超 · 赤小兔 · 骇客 · 奥特馒 · 蛋糕"
			},
			{
				"label": "一胜难求",
				"value": "6 人",
				"sub": "斗鸡 · 猛龙 · 白仔 · xxs · 沉默整个宇宙 · 洛宝"
			}
		],
		"topHeroes": [
			{
				"heroId": 29,
				"name": "巫医",
				"games": 16,
				"wins": 10,
				"rate": 62.5
			},
			{
				"heroId": 25,
				"name": "巫妖",
				"games": 14,
				"wins": 9,
				"rate": 64.3
			},
			{
				"heroId": 115,
				"name": "天涯墨客",
				"games": 14,
				"wins": 5,
				"rate": 35.7
			},
			{
				"heroId": 21,
				"name": "小小",
				"games": 12,
				"wins": 7,
				"rate": 58.3
			},
			{
				"heroId": 19,
				"name": "沙王",
				"games": 10,
				"wins": 8,
				"rate": 80
			},
			{
				"heroId": 5,
				"name": "风行者",
				"games": 10,
				"wins": 6,
				"rate": 60
			},
			{
				"heroId": 55,
				"name": "全能骑士",
				"games": 8,
				"wins": 4,
				"rate": 50
			},
			{
				"heroId": 100,
				"name": "亚巴顿",
				"games": 8,
				"wins": 4,
				"rate": 50
			},
			{
				"heroId": 117,
				"name": "虚无之灵",
				"games": 8,
				"wins": 3,
				"rate": 37.5
			},
			{
				"heroId": 112,
				"name": "齐天大圣",
				"games": 8,
				"wins": 2,
				"rate": 25
			},
			{
				"heroId": 26,
				"name": "暗影萨满",
				"games": 7,
				"wins": 6,
				"rate": 85.7
			},
			{
				"heroId": 4,
				"name": "水晶室女",
				"games": 7,
				"wins": 3,
				"rate": 42.9
			}
		],
		"extrema": {
			"maxKills": {
				"id": 8600000303,
				"radiant": 54,
				"dire": 36,
				"total": 90
			},
			"maxMargin": {
				"id": 8600000305,
				"radiant": 45,
				"dire": 22,
				"margin": 23
			},
			"longest": {
				"id": 8600000302,
				"durationSec": 6800
			},
			"shortest": null
		}
	}
];

export const CDEC_ARCHIVE: CdecArchive = {
	"players": 107,
	"rooms": 93,
	"games": 98,
	"pairsTotal": 543,
	"topPlayers": [
		{
			"name": "解说小海",
			"role": "student",
			"score": 108.5,
			"games": 6,
			"wins": 5,
			"rate": 83.3,
			"rank": 1,
			"id": "76561198178463831",
			"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201702/19/21/f7ff9d8b5fabfd21cea2a86497ca0ea2_middle.jpg",
			"avatarKey": "douyu:6800111"
		},
		{
			"name": "Yuk1o",
			"role": "student",
			"score": 106,
			"games": 3,
			"wins": 3,
			"rate": 100,
			"rank": 2,
			"id": "76561199091707414",
			"avatar": "https://avatars.steamstatic.com/6e41e880448337af2dd7b7635561ceba05b5e853_full.jpg",
			"avatarKey": "steam:76561199091707414"
		},
		{
			"name": "炸毛张",
			"role": "student",
			"score": 106,
			"games": 3,
			"wins": 3,
			"rate": 100,
			"rank": 3,
			"id": "76561198049970506",
			"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202208/85964803c9a24f58b07abf2601093f67_middle.jpg",
			"avatarKey": "douyu:209737"
		},
		{
			"name": "圣暮冬",
			"role": "student",
			"score": 104,
			"games": 2,
			"wins": 2,
			"rate": 100,
			"rank": 4,
			"id": "76561198327605210",
			"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202412/e71bd950706840dbad92899a81e1401f_middle.jpg",
			"avatarKey": "douyu:12378388"
		},
		{
			"name": "天天",
			"role": "student",
			"score": 104,
			"games": 2,
			"wins": 2,
			"rate": 100,
			"rank": 5,
			"id": "76561198096627343",
			"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202403/dd5e53288f8d4aefa57e260c132fbc69_middle.jpg",
			"avatarKey": "douyu:808195"
		},
		{
			"name": "Ero",
			"role": "student",
			"score": 104,
			"games": 2,
			"wins": 2,
			"rate": 100,
			"rank": 6,
			"id": "76561198142644856",
			"avatar": "https://avatars.steamstatic.com/c94633f1303787c7164b7833b0d964e87dc1217d_full.jpg",
			"avatarKey": "steam:76561198142644856"
		},
		{
			"name": "YYF",
			"role": "mid",
			"score": 104,
			"games": 2,
			"wins": 2,
			"rate": 100,
			"rank": 7,
			"id": "76561198050310737",
			"avatar": "https://apic.douyucdn.cn/upload/avanew/face/201803/23/17/faa711e232041d7525a1bd695bf8fa8e_middle.jpg",
			"avatarKey": "douyu:9999"
		},
		{
			"name": "chalice",
			"role": "senior",
			"score": 104,
			"games": 2,
			"wins": 2,
			"rate": 100,
			"rank": 8,
			"id": "76561198055004575",
			"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202009/dcc06de08b69485f8e01524293645d3a_middle.jpg",
			"avatarKey": "douyu:5135383"
		},
		{
			"name": "doinb",
			"role": "student",
			"score": 104,
			"games": 2,
			"wins": 2,
			"rate": 100,
			"rank": 9,
			"id": "76561198815594872",
			"avatar": "https://apic.douyucdn.cn/upload/avatar_v3/202004/df57d3efec57443994b960caec579364_middle.jpg",
			"avatarKey": "douyu:252140"
		},
		{
			"name": "fy",
			"role": "senior",
			"score": 104,
			"games": 2,
			"wins": 2,
			"rate": 100,
			"rank": 10,
			"id": "76561198061960890",
			"avatar": "https://avatars.steamstatic.com/2eacf9574ddbfde8381b6f3cf8a59c1cf379a056_full.jpg",
			"avatarKey": "steam:76561198061960890"
		}
	]
};

export const CDEC_TITLE = '斗鱼宝可梦碰碰车 S1';
