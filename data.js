/**
 * Jeju 6-Day Transit Execution Map — Round 4 Verified Itinerary, Dining & Private Guide Data
 * Dates: 2026-12-17 (Thu) to 2026-12-22 (Tue)
 * Verified against Jeju official bus timetables (bus.jeju.go.kr), Kakao Map business hours,
 * KMA weather forecasts, and Jeju World Heritage / Korean Encyclopedia sources.
 * No personal/sensitive information included.
 */

window.JEJU_DATA = {
  tripTitle: '济州岛 6 天乘车执行图',
  tripSubtitle: '2026.12.17 – 12.22 · 逐段乘车与实景导航驾驶舱',

  emergencyContacts: [
    { label: '城山港开船查询', phone: '064-782-5671', note: '备线 064-782-5670（Day 2 08:10 必打）' },
    { label: '牛岛环岛巴士', phone: '064-782-2626', note: '确认当日运行方向与末班' },
    { label: '济州旅游热线', phone: '1330', note: '24 小时中韩英三语求助' }
  ],

  unverifiedReminders: [
    '牛岛 12 月船班整点/半点、末班 17:00 及 14:30 发船港口未拿到船公司官表，08:10 务必致电城山港并在购票处确认。',
    '餐厅营业时间来自 Kakao Map，未逐家致电，临时休业/辣度调整需现场确认。',
    '240 路积雪时可能停运或绕行，Day 5 13:00 务必查济州警察厅路况与 CCTV。',
    '济州公交不收现金！两人各备一张 T-money 卡并提前充好现金；12:00 航班柜台时间请以机票为准。'
  ],

  universalOrderPhrases: [
    { label: '过敏', ko: '저는 ○○ 알레르기가 있어요.', zh: '我对 ○○ 过敏' },
    { label: '不辣', ko: '안 맵게 해 주세요.', zh: '请做不辣' },
    { label: '结账', ko: '계산할게요.', zh: '买单结账' }
  ],

  transitModes: {
    bus600: {
      label: '600 路机场大巴',
      shortLabel: '600 机场大巴',
      color: '#D97706',
      dashArray: null,
      weight: 5,
      googleMode: 'transit',
      badgeBg: '#FEF3C7',
      badgeText: '#92400E',
      badgeBorder: '#F59E0B'
    },
    bus111: {
      label: '111 / 101 / 211 东线公交',
      shortLabel: '111/101/211 东线',
      color: '#0284C7',
      dashArray: null,
      weight: 5,
      googleMode: 'transit',
      badgeBg: '#E0F2FE',
      badgeText: '#075985',
      badgeBorder: '#38BDF8'
    },
    bus202: {
      label: '202 西线沿海公交',
      shortLabel: '202 西线',
      color: '#0D9488',
      dashArray: null,
      weight: 5,
      googleMode: 'transit',
      badgeBg: '#CCFBF1',
      badgeText: '#115E59',
      badgeBorder: '#2DD4BF'
    },
    bus240: {
      label: '240 汉拿山雪线',
      shortLabel: '240 雪线',
      color: '#DC2626',
      dashArray: null,
      weight: 5,
      googleMode: 'transit',
      badgeBg: '#FEE2E2',
      badgeText: '#991B1B',
      badgeBorder: '#F87171'
    },
    walk: {
      label: '偶来小路 / 步行 / 环岛',
      shortLabel: '步行 / 偶来',
      color: '#15803D',
      dashArray: '7, 7',
      weight: 4,
      googleMode: 'walking',
      badgeBg: '#DCFCE7',
      badgeText: '#166534',
      badgeBorder: '#4ADE80'
    },
    ferry: {
      label: '牛岛轮渡',
      shortLabel: '轮渡',
      color: '#4F46E5',
      dashArray: '10, 6',
      weight: 4,
      googleMode: 'transit',
      badgeBg: '#E0E7FF',
      badgeText: '#3730A3',
      badgeBorder: '#818CF8'
    },
    taxi: {
      label: '打车推荐段',
      shortLabel: '打车推荐',
      color: '#475569',
      dashArray: '5, 6',
      weight: 4,
      googleMode: 'driving',
      badgeBg: '#F1F5F9',
      badgeText: '#334155',
      badgeBorder: '#94A3B8'
    }
  },

  hotels: {
    elin: {
      id: 'elin',
      nameZh: 'Hotel Elin Jeju（济州艾琳酒店）',
      shortName: 'Hotel Elin',
      nameKo: '엘린호텔',
      addressKo: '제주특별자치도 제주시 은남1길 4',
      areaZh: '济州市 · 莲洞/宝健路旁（距 수협제주도지회 站约 70m）',
      stayDays: 'Day 1 – Day 3（周四至周六退房寄存）',
      lat: 33.48932,
      lng: 126.49544
    },
    yeon: {
      id: 'yeon',
      nameZh: 'Hotel Yeon（西归浦延酒店）',
      shortName: 'Hotel Yeon',
      nameKo: '호텔연',
      addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
      areaZh: '西归浦旧城 · 前台 09:00–22:00 · 距 샛기정공원 步行 8–10 分钟',
      stayDays: 'Day 3 – Day 6（周六入住至周二退房）',
      lat: 33.24394,
      lng: 126.56212
    }
  },

  days: [
    /* ======================================================================
       DAY 1 · 周四 12/17
       ====================================================================== */
    {
      id: 'day1',
      dayNum: 1,
      date: '2026-12-17',
      weekday: '周四',
      shortDate: '12/17',
      title: '落地济州市 · 办卡安顿 + 海岸轻游/办公',
      baseHotelId: 'elin',
      weather: {
        temp: '6–10°C',
        condition: '午后转晴',
        rain: '0mm',
        wind: '微风',
        sunset: '17:28',
        level: 'good'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '济州公交不收现金！机场抵达层务必买 2 张 T-money 卡，各充 25,000 KRW 现金（支付宝/微信与 T-money 不互通，换乘识别有限）。'
        }
      ],
      legs: [
        {
          id: 'd1-leg1',
          stepNum: 1,
          time: '12:00 落地后',
          title: '济州机场 → Hotel Elin（买 T-money 卡 + 打车安顿）',
          mode: 'taxi',
          boarding: {
            zhName: '济州国际机场 1F 到达大厅出租车乘车点',
            koName: '제주국제공항',
            walkHint: '先在机场便利店（CU/GS25）买好 2 张 T-money 卡各充 25,000 KRW 现金，再出 3/4 号门打车',
            lat: 33.5066,
            lng: 126.4929
          },
          transit: {
            lineBadge: '出租车直达',
            directionKo: '제주시 연동 방면',
            directionZh: '往济州市莲洞方向（短途不绕路）',
            interval: '随时上车'
          },
          alighting: {
            zhName: 'Hotel Elin（济州艾琳酒店）',
            koName: '엘린호텔',
            duration: '约 10 分钟',
            fare: '约 6,000 KRW（≈ ¥30）',
            tmoneyHint: '打车可刷 T-money / 信用卡；到店先寄存行李或办理入住'
          },
          taxiPlanB: {
            duration: '约 10 分钟',
            costKrw: '~6,000 KRW',
            costCny: '≈ ¥30',
            note: '带大行李首选打车，比等公交快 20 分钟'
          },
          taxiCard: {
            destKo: '엘린호텔 (연동)',
            addressKo: '제주특별자치도 제주시 은남1길 4',
            destZh: 'Hotel Elin Jeju（莲洞宝健路旁）',
            noteKo: '기사님, 연동 엘린호텔로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '卡点：T-money 充值仅收韩元现金！提前备好至少 60,000 KRW 现金。'
          },
          notes: '到酒店放好行李后，步行 2–5 分钟即可在莲洞商圈吃午饭（紫菜包饭 / 猪肉汤饭 / 黑猪肉简餐）。',
          routeCoords: [
            [33.5066, 126.4929],
            [33.5015, 126.4915],
            [33.4952, 126.4902],
            [33.48932, 126.49544]
          ]
        },
        {
          id: 'd1-leg2',
          stepNum: 2,
          time: '14:00 方案 A',
          title: '远程办公：Waveless 海景咖啡 或 A\'BOUT 莲洞店',
          mode: 'taxi',
          optionTag: '方案 A · 远程办公',
          boarding: {
            zhName: 'Hotel Elin 门口',
            koName: '엘린호텔',
            walkHint: '选 A\'BOUT COFFEE 莲洞店直接步行 3 分钟；去海边 Waveless 打车 10 分钟',
            lat: 33.48932,
            lng: 126.49544
          },
          transit: {
            lineBadge: '打车 10 分钟 / 步行 3 分钟',
            directionKo: '도두·이호 해안도로 방면',
            directionZh: '往梨湖木马海滩方向（Waveless）',
            interval: '随叫随走'
          },
          alighting: {
            zhName: 'Waveless 海景咖啡（梨湖木马海滩旁）',
            koName: '웨이브리스',
            duration: '约 10 分钟',
            fare: '约 8,000 KRW（≈ ¥40）',
            tmoneyHint: '备选：A\'BOUT COFFEE 莲洞店（에이바우트커피 연동점）步行 3 分钟零交通费'
          },
          taxiPlanB: {
            duration: '约 10 分钟',
            costKrw: '~8,000 KRW',
            costCny: '≈ ¥40',
            note: '海边办公视野开阔，回莲洞同样打车 10 分钟'
          },
          taxiCard: {
            destKo: '웨이브리스 카페',
            addressKo: '제주특별자치도 제주시 도리로 106',
            destZh: 'Waveless 海景咖啡（梨湖木马旁）',
            noteKo: '기사님, 이호해변 근처 웨이브리스 카페로 가주세요.'
          },
          gateAlert: null,
          notes: '下午若需视频会议，建议莲洞 A\'BOUT COFFEE（Wi-Fi 稳、插座多）或 Waveless 二楼窗位。',
          routeCoords: [
            [33.48932, 126.49544],
            [33.4922, 126.4760],
            [33.4962, 126.4625],
            [33.4981, 126.4533]
          ]
        },
        {
          id: 'd1-leg3',
          stepNum: 3,
          time: '15:30 方案 B',
          title: '半天轻游：梨湖木马红白灯塔 → 道头海水汗蒸幕看 17:28 日落',
          mode: 'taxi',
          optionTag: '方案 B · 轻游泡汤',
          boarding: {
            zhName: '梨湖木马海滩（红白小马灯塔）',
            koName: '이호테우해수욕장',
            walkHint: '从 Hotel Elin 打车 10 分钟到红白灯塔，拍完照顺路打车 5 分钟去道头海水汗蒸幕',
            lat: 33.4979,
            lng: 126.4525
          },
          transit: {
            lineBadge: '海岸短途打车',
            directionKo: '도두해수파크 방면',
            directionZh: '沿海岸往东去道头海水汗蒸幕',
            interval: '随时打车'
          },
          alighting: {
            zhName: '道头海水汗蒸幕（看 17:28 日落）',
            koName: '도두해수파크',
            duration: '约 5 分钟',
            fare: '起步价 ~4,800 KRW（≈ ¥24）',
            tmoneyHint: '海景汤池直面飞机起降与落日海面，驱散冬日寒气'
          },
          taxiPlanB: {
            duration: '约 5–10 分钟',
            costKrw: '4,800–7,500 KRW',
            costCny: '≈ ¥24–38',
            note: '汗蒸结束后打车 10 分钟回 Hotel Elin / 莲洞宝健路'
          },
          taxiCard: {
            destKo: '도두해수파크',
            addressKo: '제주특별자치도 제주시 서해안로 236',
            destZh: '道头海水汗蒸幕（海景泡汤）',
            noteKo: '기사님, 도두해수파크로 가주세요.'
          },
          gateAlert: {
            level: 'info',
            text: '12/17 日落约 17:28，建议 16:40 前抵达海边或汗蒸幕窗位。'
          },
          notes: '红白灯塔海风大注意戴帽；泡完汤刚好回莲洞吃晚餐。',
          routeCoords: [
            [33.4979, 126.4525],
            [33.5018, 126.4590],
            [33.5048, 126.4673]
          ]
        },
        {
          id: 'd1-leg4',
          stepNum: 4,
          time: '18:30 – 21:30',
          title: '莲洞宝健路步行圈：Olive Young 采购 + 准备明日牛岛物资',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Elin',
            koName: '엘린호텔',
            walkHint: '出酒店门即莲洞核心商圈，全程步行 3–8 分钟',
            lat: 33.48932,
            lng: 126.49544
          },
          transit: {
            lineBadge: '步行逛街',
            directionKo: '누웨마루거리 (바오젠거리)',
            directionZh: '往莲洞步行街 / Olive Young 方向',
            interval: '步行 3–8 分钟'
          },
          alighting: {
            zhName: '莲洞步行街（宝健路）',
            koName: '누웨마루거리',
            duration: '步行 3 分钟',
            fare: '免费',
            tmoneyHint: '提前备好防风外套、暖宝宝；检查 T-money 余额'
          },
          taxiPlanB: {
            duration: '步行即可',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '就在酒店隔壁街区，无需打车'
          },
          taxiCard: {
            destKo: '엘린호텔 (연동)',
            addressKo: '제주특별자치도 제주시 은남1길 4',
            destZh: '返回 Hotel Elin 酒店',
            noteKo: '기사님, 연동 엘린호텔로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '睡前检查：明天 07:45 起床，08:10 致电城山港 064-782-5671 确认开船；护照原件与 T-money 放进随身小包！'
          },
          notes: '明天成山风速约 8 m/s、阵风约 12 m/s（多云），务必带防风外套和帽子。',
          routeCoords: [
            [33.48932, 126.49544],
            [33.4882, 126.4912],
            [33.4869, 126.4902]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 2 · 周五 12/18 · 牛岛 + 城山日出峰（Round 2 & 3 核定版）
       ====================================================================== */
    {
      id: 'day2',
      dayNum: 2,
      date: '2026-12-18',
      weekday: '周五',
      shortDate: '12/18',
      title: '东线核定版：牛岛逆时针环岛 + 城山日出峰',
      baseHotelId: 'elin',
      weather: {
        temp: '5–11°C',
        condition: '多云 · 海风较大',
        rain: '0mm',
        wind: '均风 8 m/s · 阵风 12 m/s',
        sunset: '17:26',
        level: 'warn'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '08:10 房间先打 064-782-5670 / 5671 确认牛岛开船！08:20 看 Naver Map 111 路实时位置。带护照原件、T-money、防风外套。'
        },
        {
          level: 'info',
          text: '停航备选：照样去城山 → 城山日出峰 → 가시아방국수 午餐（10:00–20:30，最后点单 19:50）→ 광치기 海滩 → 晚餐改莲洞 만선바다 青花鱼刺身（12:00–22:00）。主方案取消咸德（16:33 班次 17:23 才到，已近 17:26 日落）。'
        }
      ],
      legs: [
        {
          id: 'd2-leg1',
          stepNum: 1,
          time: '08:50 – 09:08',
          title: '出门快买早餐（담김밥/便利店）→ 打车直达济州客运总站',
          mode: 'taxi',
          boarding: {
            zhName: 'Hotel Elin → 담김밥 / 便利店（直线 120m）',
            koName: '담김밥',
            walkHint: '08:50 出门，5 分钟内快手拿早餐（담김밥 삼무로9길 39 或楼下便利店）；08:55 准时上出租车去总站（约 2.8km，留足 13–15 分钟早高峰余量，09:08 前到）',
            lat: 33.48932,
            lng: 126.49544
          },
          transit: {
            lineBadge: '5 分钟快买早餐 + 打车 13–15 分钟',
            directionKo: '제주버스터미널 방면',
            directionZh: '往济州客运总站（双保险：冲 09:10 的 111 路；慢 3 分钟无痛接 09:19 101 / 09:30 211）',
            interval: '08:55 必须上出租车'
          },
          alighting: {
            zhName: '济州客运总站（제주버스터미널）',
            koName: '제주버스터미널',
            duration: '约 13–15 分钟（留足早高峰余量）',
            fare: '约 6,000 KRW（≈ ¥30）',
            tmoneyHint: '济州公交禁止车内饮食！若改坐 09:30 211 路，在总站从容吃完再上车'
          },
          taxiPlanB: {
            duration: '约 13–15 分钟',
            costKrw: '~6,000 KRW',
            costCny: '≈ ¥30',
            note: '08:55 上车稳冲 09:10 的 111 路；错过即无缝接 09:30 的 211 路（10:43 到港稳坐 11:30 船，景点零丢失）'
          },
          taxiCard: {
            destKo: '제주버스터미널',
            addressKo: '제주특별자치도 제주시 서광로 174',
            destZh: '济州客运总站（乘 111/101/211 路）',
            noteKo: '기사님, 제주버스터미널로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '时间闸门：08:55 没拿到紫菜包饭立刻转便利店或去总站买！08:55 上出租车→冲 09:10 的 111；万一慢几分钟直接接 09:30 的 211（10:43 到港稳坐 11:30 船，余量 47 分钟）'
          },
          dining: [
            {
              mealTag: 'D2 早餐 · 打包',
              nameZh: '담김밥 紫菜包饭（直线 120m）',
              nameKo: '담김밥',
              addressKo: '제주시 삼무로9길 39',
              hours: '周五 08:30–18:00',
              orderKo: '기본김밥 한 줄, 소불고기김밥 한 줄 포장해 주세요.',
              orderZh: '原味、烤牛肉紫菜包饭各一条，打包。约 ₩9,500',
              howToEat: '到客运总站趁热吃一部分，没吃完的封好，公交车上别吃。'
            }
          ],
          notes: '注意 326 路常规班次已停运，从酒店去总站直接打车最稳。',
          routeCoords: [
            [33.48932, 126.49544],
            [33.4945, 126.5020],
            [33.4996, 126.5146]
          ]
        },
        {
          id: 'd2-leg2',
          stepNum: 2,
          time: '09:10 – 10:26',
          title: '济州客运总站 → 城山港（09:10 坐 111 路；备选 101 / 211）',
          mode: 'bus111',
          boarding: {
            zhName: '济州客运总站（东线急行/干线站台）',
            koName: '제주버스터미널',
            walkHint: '总站 09:10（111）、09:19（101）、09:30（211）、09:50（111）连着发车，到站坐最先来的！',
            lat: 33.4996,
            lng: 126.5146
          },
          transit: {
            lineBadge: '111 路急行（备选 09:19 101 / 09:30 211）',
            directionKo: '성산항 방면',
            directionZh: '往城山港方向（101 到 성산항입구 约 10:43 再走几分钟；211 10:43 直达城山港）',
            interval: '09:10 / 09:19 / 09:30 连发'
          },
          alighting: {
            zhName: '城山港客运站（성산항）',
            koName: '성산항',
            duration: '约 76 分钟（10:26 抵达）',
            fare: '约 3,000 KRW（刷 T-money）',
            tmoneyHint: '急行大巴前门上车刷卡、后门下车务必再刷一次卡！不收现金'
          },
          taxiPlanB: {
            duration: '约 55 分钟',
            costKrw: '~45,000 KRW',
            costCny: '≈ ¥230',
            note: '111/101/211 班次极密，优先坐公交即可'
          },
          taxiCard: {
            destKo: '성산항 여객터미널',
            addressKo: '제주특별자치도 서귀포시 성산읍 성산등용로 112-7',
            destZh: '城山港客运码头（坐船去牛岛）',
            noteKo: '기사님, 우도 배 타는 성산항으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '10:26 到城山港后：去程、回程各填 1 份乘船申报单（共 2 份），出示护照原件买往返船票（约 ₩11,000/人）！'
          },
          notes: '111 总站 09:10 → 城山港 10:26；若坐 09:30 的 211，10:43 到城山港仍能赶上 11:00 船。',
          routeCoords: [
            [33.4996, 126.5146],
            [33.4790, 126.5850],
            [33.4520, 126.6780],
            [33.4480, 126.7850],
            [33.4590, 126.8750],
            [33.47131, 126.93044]
          ]
        },
        {
          id: 'd2-leg3',
          stepNum: 3,
          time: '11:00 – 14:30',
          title: '11:00 牛岛轮渡 → 逆时针环岛巴士（黑沙滩 → 해광식당 → 블랑로쉐 → 13:33 回港）',
          mode: 'ferry',
          boarding: {
            zhName: '城山港码头 → 牛岛（천진항 / 하우목동항）',
            koName: '성산항 여객터미널',
            walkHint: '11:00 上船（赶不上坐 11:30），买票时用英文问：“Which port does this ferry arrive at, and which port for the 14:30 return?”（靠天津港 Cheonjin 还是下牛木洞港 Haumokdong）。11:15–11:20 靠岸（车先下人后下），买红色环岛巴士票（约 ₩10,000，每 20 分一班）',
            lat: 33.4735,
            lng: 126.9344
          },
          transit: {
            lineBadge: '牛岛轮渡 + 红色逆时针环岛巴士',
            directionKo: '검멀레(黑沙滩) → 하고수동(午餐) → 서빈백사(白沙滩)',
            directionZh: '逆时针：11:30 天津港上车(11:45 到黑沙滩) → 12:25 上车(12:33 到下古水洞) → 13:33 上车回港',
            interval: '轮渡约 30 分；巴士每 20 分（下古水洞 :13/:33/:53）'
          },
          alighting: {
            zhName: '14:30 坐船离岛返回城山港（备选 15:00）',
            koName: '우도 천진항',
            duration: '船程 15 分钟 · 岛上约 3 小时',
            fare: '往返船票 ~₩11,000 + 环岛巴士 ~₩10,000',
            tmoneyHint: '买巴士票时用英文问：“Which direction does the tour bus go today? Black Sand Beach first?”（或把屏幕指给售票员看：오늘 버스 어느 방향으로 돌아요?）；车票绕回购票港即收走'
          },
          taxiPlanB: {
            duration: '船+环岛巴士',
            costKrw: '合计 ~21,000 KRW/人',
            costCny: '≈ ¥108/人',
            note: '两港轮流发船，若 14:30 不从你的港口走就等 15:00，切勿跨港追船'
          },
          taxiCard: {
            destKo: '우도 천진항 (성산항 배)',
            addressKo: '제주특별자치도 제주시 우도면 연평리',
            destZh: '牛岛天津港（坐船回城山港）',
            noteKo: '기사님, 성산항 가는 배 타는 항구로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '离岛硬闸门：赶 14:30 船在하고수동首推 13:33 上车（顺看白沙滩），最晚必须 13:45 到站台坐 13:53 班次直接回港！冬季末班船按 17:00 算，切勿碰末班。'
          },
          dining: [
            {
              mealTag: 'D2 午餐 · 海鲜（12:38–13:15）',
              nameZh: '우도해광식당（下古水洞）',
              nameKo: '우도해광식당',
              addressKo: '제주시 우도면 하고수길 69',
              hours: '周五 09:30–20:00',
              orderKo: '보말전복톳칼국수 하나, 우도성게비빔밥 하나 주세요.',
              orderZh: '海螺鲍鱼羊栖菜刀削面、海胆拌饭各一。约 ₩34,000',
              howToEat: '先喝鲜汤再吃面；海胆拌饭轻轻拌匀，先别急着加辣酱。'
            },
            {
              mealTag: 'D2 甜品 · 外带（13:15–13:28）',
              nameZh: '블랑로쉐 花生冰淇淋',
              nameKo: '블랑로쉐',
              addressKo: '제주시 우도면 우도해안길 783',
              hours: '11:00–17:00',
              orderKo: '땅콩아이스크림 하나 포장해 주세요.',
              orderZh: '花生冰淇淋一份，外带边走边看下古水洞海滩。',
              howToEat: '13:28 前务必回到 하고수동 站台等 13:33 巴士！'
            },
            {
              mealTag: '停航备选午餐',
              nameZh: '가시아방국수（城山）',
              nameKo: '가시아방국수',
              addressKo: '서귀포시 성산읍 섭지코지로 10',
              hours: '周五 10:00–20:30（最后点单 19:50）',
              orderKo: '커플세트 하나 주세요.',
              orderZh: '双人套餐一份（₩36,000），或点猪肉汤面 + 拌面各一（₩18,000）。直接把「给店员看」页面亮出来即可。',
              howToEat: '仅当 08:10 确认牛岛停航时启用，吃完去 광치기 海滩。'
            }
          ],
          guide: {
            placeTitle: '牛岛 · 双色沙滩与海女文化',
            whatToSee: '一天看两种沙。黑沙滩来自火山岩，白沙滩是海里的红藻石（홍조단괴，韩国天然纪念物第 438 号），不是珊瑚。',
            howToSee: '在 검멀레 先抬头看崖壁的层理，再下到沙滩回望。到 서빈백사 蹲下看，颗粒圆得像爆米花。别带走，法律禁止。',
            history: '岛形像卧牛，所以叫牛岛。这里也是海女的岛，她们不背氧气瓶，出水时那声哨音叫“숨비소리”。济州海女文化 2016 年列入联合国非遗。'
          },
          notes: '13:33 上车后：从 천진항 来的 13:45 在 서빈백사 下车看 20 分钟 → 14:05 上车 → 14:10 到港；从 하우목동항 来的 13:40 到港后步行 15 分钟看白沙滩，14:05 折返。若当日改顺时针，则先下古水洞吃饭再去黑沙滩。',
          routeCoords: [
            [33.4735, 126.9344],
            [33.4927, 126.9517],
            [33.4984, 126.9665],
            [33.5138, 126.9585],
            [33.50948, 126.94293],
            [33.4927, 126.9517]
          ]
        },
        {
          id: 'd2-leg4',
          stepNum: 4,
          time: '14:45 – 16:15',
          title: '城山港打车 5 分钟 → 城山日出峰（15:45 下山，16:15 前出园）',
          mode: 'taxi',
          boarding: {
            zhName: '城山港客运码头出口',
            koName: '성산항',
            walkHint: '14:45 下船走出码头即打车，5 分钟直达城山日出峰入口（门票 ₩5,000）',
            lat: 33.4735,
            lng: 126.9344
          },
          transit: {
            lineBadge: '短途打车 5 分钟',
            directionKo: '성산일출봉 방면',
            directionZh: '往城山日出峰正门（登顶往返约 60 分钟，不爬可走海岸步道）',
            interval: '随时打车'
          },
          alighting: {
            zhName: '城山日出峰（성산일출봉）',
            koName: '성산일출봉',
            duration: '车程 5 分钟 · 游览至 16:15',
            fare: '起步价 ~4,800 KRW + 登顶门票 ₩5,000',
            tmoneyHint: '左侧免费海岸线，右侧收费登顶线看碗状火山口'
          },
          taxiPlanB: {
            duration: '约 5 分钟',
            costKrw: '~4,800 KRW',
            costCny: '≈ ¥24',
            note: '打车最快省力，给登顶留足时间'
          },
          taxiCard: {
            destKo: '성산일출봉',
            addressKo: '제주특별자치도 서귀포시 성산읍 일출로 284-12',
            destZh: '城山日出峰入口',
            noteKo: '기사님, 성산일출봉 입구로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '硬闸门：15:45 必须开始下山，16:15 前出园，16:25 走到 성산일출봉입구 站等 16:33 的 101 路！'
          },
          guide: {
            placeTitle: '城山日出峰 · 约 5000–6700 年前的海底火山',
            whatToSee: '山顶没有尖峰，是一只边缘带齿的大碗。海水遇上岩浆，炸出了它。',
            howToSee: '上山走登顶道，途中回头看城山镇和连岛的沙洲。15:45 往下走。海浪切开的崖壁，要到山脚海岸一侧看。',
            history: '济州世界遗产本部 2024 年研究显示它只有约 5000–6700 岁（至少三次喷发）。旁边的 터진목 沙滩，是 4·3 事件中城山居民遇害的地方，如今立有纪念雕塑，路过时请放低声音。'
          },
          notes: '想顺路看咸德需坐 15:38 班次且放弃登顶，今天多云不推荐，直接按主方案走。',
          routeCoords: [
            [33.4735, 126.9344],
            [33.4655, 126.9362],
            [33.4589, 126.9425]
          ]
        },
        {
          id: 'd2-leg5',
          stepNum: 5,
          time: '16:33 – 18:30',
          title: '16:33 坐 101 路返程 → 莲洞晚餐 영락마을회관국수',
          mode: 'bus111',
          boarding: {
            zhName: '城山日出峰入口站东侧（성산일출봉입구[동] · 往济州市）',
            koName: '성산일출봉입구[동]',
            walkHint: '16:25 到东侧站台（성산일출봉입구[동]），核对是往 제주시（济州市）方向！',
            lat: 33.46272,
            lng: 126.93303
          },
          transit: {
            lineBadge: '16:33 坐 101 路（备选 16:40 211 / 16:55 111）',
            directionKo: '제주버스터미널 방면',
            directionZh: '往济州客运总站方向（101 17:59 到；211 17:50 到；111 18:06 到）',
            interval: '16:33 / 16:40 / 16:55 连续三班'
          },
          alighting: {
            zhName: '济州客运总站 → 打车 15 分钟回莲洞吃晚餐',
            koName: '영락마을회관국수 연동본점',
            duration: '公交约 85 分钟 + 打车回莲洞约 15 分钟',
            fare: '公交 ~3,000 KRW + 打车 ~6,000 KRW',
            tmoneyHint: '上下车均刷 T-money；18:30 到 영락마을회관국수（午休 14:00–17:00，晚市开到 23:00）'
          },
          taxiPlanB: {
            duration: '约 55 分钟直回莲洞',
            costKrw: '~45,000 KRW',
            costCny: '≈ ¥230',
            note: '16:33 / 16:40 / 16:55 三班连发，坐公交非常稳'
          },
          taxiCard: {
            destKo: '영락마을회관국수 연동본점',
            addressKo: '제주특별자치도 제주시 신대로16길 37-1',
            destZh: '永乐村会馆汤面 莲洞总店（晚餐）',
            noteKo: '기사님, 연동 영락마을회관국수로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '防坐反车：认准车头方向 제주시 / 제주버스터미널，切勿坐成往西归浦方向的车！'
          },
          dining: [
            {
              mealTag: 'D2 晚餐 · 本地平民面（18:30）',
              nameZh: '영락마을회관국수 연동본점',
              nameKo: '영락마을회관국수 연동본점',
              addressKo: '제주시 신대로16길 37-1',
              hours: '周五 08:00–23:00（午休 14:00–17:00）',
              orderKo: '몸고기국수 하나, 비빔고기국수 하나 주세요.',
              orderZh: '马尾藻猪肉汤面、拌面各一。约 ₩24,000',
              howToEat: '“몸”是马尾藻，本地人办喜事常煮。先喝原汤，再加辣粉。'
            },
            {
              mealTag: '停航备选晚餐 · 青花鱼刺身',
              nameZh: '만선바다（莲洞）',
              nameKo: '만선바다',
              addressKo: '제주시 삼무로1길 6',
              hours: '周五 12:00–22:00',
              orderKo: '고등어회 작은 거 하나 주세요.',
              orderZh: '青花鱼刺身小份（₩60,000）。',
              howToEat: '用海苔包着米饭和青花鱼刺身蘸特调酱汁吃。'
            }
          ],
          notes: '吃完步行回 Hotel Elin 整理行李，明早周六退房寄存行李。',
          routeCoords: [
            [33.46272, 126.93303],
            [33.4590, 126.8750],
            [33.4480, 126.7850],
            [33.4520, 126.6780],
            [33.4790, 126.5850],
            [33.4996, 126.5146],
            [33.48932, 126.49544]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 3 · 周六 12/19 · 09:00 起床版 · 涯月 + 挟才，17:27 600 路搬去西归浦
       ====================================================================== */
    {
      id: 'day3',
      dayNum: 3,
      date: '2026-12-19',
      weekday: '周六',
      shortDate: '12/19',
      title: '换酒店日：09:00 起床 → 顺风走涯月·挟才 + 17:27 600 路南下（19:05 到酒店）',
      baseHotelId: 'yeon',
      weather: {
        temp: '6–8°C · 7级阵风',
        condition: '6–8°C · 7级阵风 · 韩国气象厅报下午 60% 有雨 / Open-Meteo 报无雨（带伞，晴逛海滩/雨进恒温双龙溶洞，汉谭→郭支 100% 顺风）',
        rain: '两源分歧：韩国气象厅下午 60% 有雨 / Open-Meteo 无雨（务必带伞）',
        wind: '北偏东阵风 7 级（汉谭 → 郭支 100% 顺风）',
        sunset: '17:26',
        level: 'warn'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '晨间顺排：09:00 起床（最晚 09:15，硬上限 09:30）→ 09:40 先在 Hotel Elin 退房寄行李 → 09:45 无情解酒汤早餐 → 10:20 门口打车去五日市场站 → 赶 10:43 202 路。'
        },
        {
          level: 'warn',
          text: '天气两源分歧：6–8°C · 7级阵风 · 韩国气象厅报下午 60% 有雨 / Open-Meteo 报无雨。务必带伞与防风外套！汉谭 → 郭支 100% 顺风不吹脸，下午挟才视天气二选一：晴逛海滩 / 雨进翰林公园恒温双龙溶洞。'
        },
        {
          level: 'critical',
          text: '撤离红线：推荐 15:24 坐 202 路离开挟才（余量 32 分钟稳赶 17:27 600 路）；最晚 15:39 那班（余量 17 分，15:54 来不及）；打车回酒店最晚 16:15 走。错过 17:27 可查 Naver 约 18:17 班次或打车直达（前台开到 22:00）。'
        }
      ],
      legs: [
        {
          id: 'd3-leg1',
          stepNum: 1,
          time: '09:40 – 10:35',
          title: '09:40 Hotel Elin 退房寄存 → 09:45 무정해장국 早餐 → 10:20 门口打车去五日市场站',
          mode: 'taxi',
          boarding: {
            zhName: 'Hotel Elin 退房 → 无情解酒汤早餐',
            koName: '무정해장국',
            walkHint: '09:00 起床（最晚 09:15，硬上限 09:30）→ 09:40 先在 Hotel Elin 退房并将大件行李寄存在前台 → 09:45 步行 240m 到 무정해장국 吃早餐 → 10:20 直接从早餐店门口打车去 제주민속오일장 站（不用回酒店！）',
            lat: 33.49087,
            lng: 126.49340
          },
          transit: {
            lineBadge: '先退房寄存 + 早餐 + 10:20 门口打车 10 分',
            directionKo: '제주민속오일장 정류장 (한림 방면)',
            directionZh: '吃完直接从 무정해장국 门口打车去五日市场站上 202 西行，零折返最顺',
            interval: '10:35 前到达五日市场站'
          },
          alighting: {
            zhName: '五日市场站（제주민속오일장）',
            koName: '제주민속오일장',
            duration: '打车约 10 分钟',
            fare: '约 6,000 KRW（≈ ¥30）',
            tmoneyHint: '确认站台是往 한림（翰林）/ 애월（涯月）西行方向'
          },
          taxiPlanB: {
            duration: '约 10 分钟',
            costKrw: '~6,000 KRW',
            costCny: '≈ ¥30',
            note: '直接从无情解酒汤门口打车，不走回头路，稳接 10:43（备选 11:03）202 路'
          },
          taxiCard: {
            destKo: '제주민속오일장 버스정류장 (한림방면)',
            addressKo: '제주특별자치도 제주시 오일장서길 26',
            destZh: '济州民俗五日市场公交站（坐 202 路往翰林）',
            noteKo: '기사님, 202번 타는 제주민속오일장 정류장(한림 방면)으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '晨间顺排：09:00 起床（最晚 09:15，硬上限 09:30）→ 09:40 先在 Hotel Elin 退房寄行李 → 09:45 无情解酒汤早餐 → 10:20 门口打车去五日市场站 → 赶 10:43 202 路。'
          },
          waypoints: [
            {
              tag: '早餐步行 240m',
              nameZh: '无情解酒汤（무정해장국）',
              nameKo: '무정해장국',
              nameEn: 'Mujeong Haejangguk',
              addressKo: '제주특별자치도 제주시 신대로10길 29',
              lat: 33.49087,
              lng: 126.49340,
              travelMode: 'walking',
              note: '周六 06:00–15:00 · 09:45–10:15 吃热乎牛肉解酒汤，10:20 直接门口打车去五日市场站'
            },
            {
              tag: '202 西行站台',
              nameZh: '济州民俗五日市场站北侧',
              nameKo: '제주민속오일장[북]',
              nameEn: 'Jeju Folk 5-Day Market Stop [North]',
              addressKo: '제주특별자치도 제주시 오일장서길 26',
              lat: 33.49367,
              lng: 126.47846,
              travelMode: 'driving',
              note: '10:35 前抵达，认准 한림 / 애월 西行方向，赶 10:43（备选 11:03）202 路'
            }
          ],
          dining: [
            {
              mealTag: 'D3 早餐 · 牛肉解酒汤（09:45–10:15）',
              nameZh: '무정해장국（距酒店 240m）',
              nameKo: '무정해장국',
              addressKo: '제주시 신대로10길 29',
              hours: '周六 06:00–15:00',
              orderKo: '소고기해장국 두 그릇 주세요. 다대기는 따로 주세요.',
              orderZh: '牛肉解酒汤两碗，辣酱分开放。约 ₩20,000',
              howToEat: '先喝清汤，再分次加辣酱，最后泡饭。不想吃血块用英文说：“No blood pudding, please.”（或指给店员看：선지는 빼 주세요）。'
            }
          ],
          notes: '先退房寄存再吃早饭，10:20 直接从 무정해장국 门口打车去五日市场站，省去走回酒店折返。',
          routeCoords: [
            [33.48932, 126.49544],
            [33.49087, 126.49340],
            [33.4920, 126.4820],
            [33.49367, 126.47846]
          ]
        },
        {
          id: 'd3-leg2',
          stepNum: 2,
          time: '10:43 – 11:22',
          title: '五日市场站 → 涯月汉谭洞（10:43 坐 202 路，备选 11:03）',
          mode: 'bus202',
          boarding: {
            zhName: '济州民俗五日市场站北侧（제주민속오일장[북] · 往翰林）',
            koName: '제주민속오일장[북]',
            walkHint: '10:43 上 202 路（备选 11:03），全天 15–20 分钟一班',
            lat: 33.49367,
            lng: 126.47846
          },
          transit: {
            lineBadge: '202 路 西线沿海公交',
            directionKo: '한림 / 고산 방면',
            directionZh: '往涯月 / 翰林 / 高山方向（西行）',
            interval: '15–20 分钟一班（10:43 / 11:03）'
          },
          alighting: {
            zhName: '汉谭洞站（한담동）',
            koName: '한담동',
            duration: '约 39 分钟（约 11:22 抵达）',
            fare: '1,150 KRW（刷 T-money）',
            tmoneyHint: '上车下车均刷 T-money，保留换乘记录'
          },
          taxiPlanB: {
            duration: '约 25 分钟',
            costKrw: '~20,000 KRW',
            costCny: '≈ ¥100',
            note: '202 路班次很密，坐公交即可'
          },
          taxiCard: {
            destKo: '애월 한담해안산책로',
            addressKo: '제주특별자치도 제주시 애월읍 애월로1길 26-4',
            destZh: '涯月汉谭海岸散步路',
            noteKo: '기사님, 애월 한담동(한담해안산책로)으로 가주세요.'
          },
          gateAlert: null,
          notes: '11:22 抵达汉谭洞，下车立刻顺风开始走汉谭海岸步道。',
          routeCoords: [
            [33.49367, 126.47846],
            [33.4910, 126.4450],
            [33.4835, 126.3950],
            [33.4705, 126.3480],
            [33.46264, 126.31269]
          ]
        },
        {
          id: 'd3-leg3',
          stepNum: 3,
          time: '11:22 – 12:45',
          title: '顺风走偶来 15-B：汉谭海岸步道 → 郭支 + 涯月 4 家精选咖啡厅',
          mode: 'walk',
          boarding: {
            zhName: '한담동 → 汉谭海岸步道入口（100% 顺风起点）',
            koName: '한담해안산책로',
            walkHint: '6–8°C 北偏东 7 级阵风，按「汉谭洞 → 郭支」走 100% 顺风不吹脸！沿水边约 1.2km 走到 곽지해수욕장，途中挑 1 家精选海景咖啡躲风暖身',
            lat: 33.46264,
            lng: 126.31269
          },
          transit: {
            lineBadge: '偶来 15-B 顺风徒步 + 海景咖啡',
            directionKo: '한담동 → 곽지해수욕장',
            directionZh: '100% 顺风不吹脸 + 零回头路，海一直在右手边，跟橙色偶来标记走',
            interval: '步行 + 咖啡约 1 小时 20 分'
          },
          alighting: {
            zhName: '郭支海水浴场公交站（곽지해수욕장）',
            koName: '곽지해수욕장',
            duration: '约 12:45 走到郭支站等 12:49 的 202 路',
            fare: '步道免费',
            tmoneyHint: '走完顺路在 곽지해수욕장 站直接上 202 去挟才，零回头路'
          },
          taxiPlanB: {
            duration: '全程平缓顺风步行',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '若风太大或飘雨可直接在咖啡厅多坐一会儿，再打车 5 分钟到郭支站或直奔挟才'
          },
          taxiCard: {
            destKo: '해지개카페 (애월)',
            addressKo: '제주특별자치도 제주시 애월읍 애월북서길 52',
            destZh: 'Haejigae 涯月海景咖啡',
            noteKo: '기사님, 애월 해지개카페로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '天气提醒：6–8°C、7 级阵风（韩国气象厅报下午 60% 有雨 / Open-Meteo 报无雨，备伞）。汉谭洞 → 郭支 100% 顺风不吹脸；点下方「咖啡 4」挑室内海景位避风暖身！'
          },
          cafes: [
            {
              tag: '韩屋海景 · 避风首选',
              nameZh: '海之崖咖啡',
              nameKo: '해지개카페',
              nameEn: 'Haejigae Cafe',
              addressKo: '제주특별자치도 제주시 애월읍 애월북서길 52',
              hours: '周六 09:00–21:00（最后点单 20:20）',
              budget: '人均 ₩12,000–18,000（≈ ¥60–90）',
              signature: '海之崖黑芝麻拿铁（흑임자라떼 ₩10,000）、玄武岩面包（현무암빵）、蒜香法棍（마농바게트）。',
              pitfall: '饮品偏贵（美式 ₩7,500+），但 1–2 楼室内落地窗空间大、座位充足，7 级大风天最适合躲进室内暖和看海。',
              lat: 33.46421,
              lng: 126.30896
            },
            {
              tag: '经典地标 · 紧贴步道',
              nameZh: '春日咖啡',
              nameKo: '봄날카페',
              nameEn: 'Bomnal Cafe',
              addressKo: '제주특별자치도 제주시 애월읍 애월로1길 25',
              hours: '周六 09:00–21:30（最后点单 21:00）',
              budget: '人均 ₩8,000–12,000（≈ ¥40–60）',
              signature: '济州柑橘鲜奶茶（감귤밀크티）、汉拿峰气泡饮（한라봉에이드）、经典维也纳咖啡。',
              pitfall: '入口必须每人点一杯饮品才能进院拍照，不可空手进去逛；今天风大露天座冷，优先抢室内窗边位。',
              lat: 33.46246,
              lng: 126.30959
            },
            {
              tag: '现烤舒芙蕾 · 甜品控',
              nameZh: '部落舒芙蕾咖啡',
              nameKo: '트라이브 애월',
              nameEn: 'Tribe Aewol',
              addressKo: '제주특별자치도 제주시 애월읍 애월로 11',
              hours: '周六 09:00–21:00（最后点单 20:30）',
              budget: '人均 ₩14,000–20,000（≈ ¥70–100，两人拼一份更划算）',
              signature: '汉拿峰舒芙蕾松饼（한라봉 수플레）、山茶花/石爷爷舒芙蕾、汉拿峰雪葩气泡饮。',
              pitfall: '舒芙蕾现烤需等 15–20 分钟，赶 12:49 的 202 路建议 12:00 前下单；两人拼 1 份配热饮刚好不腻。',
              lat: 33.45931,
              lng: 126.31101
            },
            {
              tag: '高性价比 · 快捷外带',
              nameZh: '兰迪甜甜圈涯月店',
              nameKo: '랜디스도넛 제주애월점',
              nameEn: "Randy's Donuts Aewol",
              addressKo: '제주특별자치도 제주시 애월읍 애월로 27-1',
              hours: '周六 09:30–18:30（热门款售完即止）',
              budget: '人均 ₩6,000–10,000（≈ ¥30–50，甜甜圈 ₩2,500–4,500/个）',
              signature: '原味糖霜（Glazed）、黄油酥粒（Butter Crumb）、济州限定柑橘/花生甜甜圈。',
              pitfall: '一楼点单外带、二楼海景位较紧；不想花 ₩10,000 喝网红咖啡时，买 1–2 个热乎垫肚子最划算。',
              lat: 33.46331,
              lng: 126.31412
            }
          ],
          waypoints: [
            {
              tag: '顺风步道起点',
              nameZh: '汉谭海岸步道入口',
              nameKo: '한담해안산책로',
              nameEn: 'Handam Coastal Walk',
              addressKo: '제주특별자치도 제주시 애월읍 애월로1길 26-4',
              lat: 33.46264,
              lng: 126.31269,
              travelMode: 'walking',
              note: '下 202 路走下斜坡即达，由此向西南往郭支走全程顺风不吹脸'
            },
            {
              tag: '步道终点 & 202 站',
              nameZh: '郭支海水浴场（202 西行站）',
              nameKo: '곽지해수욕장',
              nameEn: 'Gwakji Beach & Bus 202 Stop',
              addressKo: '제주특별자치도 제주시 애월읍 곽지리',
              lat: 33.44843,
              lng: 126.30746,
              travelMode: 'walking',
              note: '12:45 前走到郭支站台，无缝坐 12:49（备选 13:09）的 202 路去挟才，零回头路'
            }
          ],
          guide: {
            placeTitle: '涯月汉潭海岸与偶来 15-B · 《漂海录》故乡',
            whatToSee: '黑色熔岩伸进浅绿的海，步道贴着水边，约 1.2 公里。',
            howToSee: '从 한담동 往 곽지 走，海一直在右手边。今天北偏东 7 级阵风，此方向 100% 顺风不吹脸。先走路，后喝咖啡。这是 15-B 的反方向，跟橙色标记走。',
            history: '这里是张汉喆的故乡。1770 年冬天他坐船赴考，遇风暴漂流，活着回来后写下《漂海录》。看完他的故事，再看这片海，就不只是咖啡馆的窗景了。'
          },
          notes: '12:45 前走到 곽지해수욕장 站台，无缝衔接 12:49（备选 13:09）的 202 路去挟才。',
          routeCoords: [
            [33.46264, 126.31269],
            [33.4625, 126.3105],
            [33.4578, 126.3072],
            [33.44843, 126.30746]
          ]
        },
        {
          id: 'd3-leg4',
          stepNum: 4,
          time: '12:49 – 15:20',
          title: '郭支坐 12:49 202 路（13:15 到）→ 13:22–14:25 挟才午餐 안녕협재씨（周六排队超 15 分钟果断换 협재칼국수）→ 14:25–15:20 挟才海滩 / 翰林公园双龙溶洞二选一（晴看海、雨进恒温溶洞）',
          mode: 'bus202',
          boarding: {
            zhName: '郭支海水浴场站（곽지해수욕장）',
            koName: '곽지해수욕장',
            walkHint: '12:49 上 202 路继续西行（备选 13:09），13:15 在 협재해수욕장 下车，步行 450m 到午餐店',
            lat: 33.44843,
            lng: 126.30746
          },
          transit: {
            lineBadge: '202 路 西线沿海公交',
            directionKo: '협재·고산 방면',
            directionZh: '往挟才 / 翰林 / 高山方向',
            interval: '约 15–20 分钟一班（12:49 / 13:09）'
          },
          alighting: {
            zhName: '挟才海水浴场站（협재해수욕장）',
            koName: '협재해수욕장',
            duration: '公交约 26 分钟（13:15 抵达）',
            fare: '1,150 KRW（刷 T-money）',
            tmoneyHint: '13:22–14:25 午餐（排队超 15 分钟果断换 협재칼국수）→ 14:25–15:20 挟才海滩 / 翰林公园双龙溶洞二选一（晴看海、雨进恒温溶洞）'
          },
          taxiPlanB: {
            duration: '约 15 分钟',
            costKrw: '~12,000 KRW',
            costCny: '≈ ¥60',
            note: '如果海风太冷或下雨想省等车时间，可直接打车去挟才'
          },
          taxiCard: {
            destKo: '안녕협재씨 제주점',
            addressKo: '제주특별자치도 제주시 한림읍 협재1길 30',
            destZh: '你好挟才先生（海鲜拌饭午餐）',
            noteKo: '기사님, 협재해수욕장 근처 안녕협재씨로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '撤离红线：推荐 15:24 坐 202 路离开挟才（余量 32 分钟稳赶 17:27 600 路）；最晚 15:39 那班（余量 17 分，15:54 来不及）；打车回酒店最晚 16:15 走。'
          },
          waypoints: [
            {
              tag: '午餐主打 · 步行 450m',
              nameZh: '你好挟才先生（海鲜拌饭）',
              nameKo: '안녕협재씨 제주점',
              nameEn: 'Annyeong Hyeopjae-ssi',
              addressKo: '제주특별자치도 제주시 한림읍 협재1길 30',
              lat: 33.39450,
              lng: 126.23920,
              travelMode: 'walking',
              note: '周六 09:00–16:30（最后点单 15:50）· 13:22–14:25 酱腌小虾/章鱼拌饭，周六排队超 15 分钟果断换 협재칼국수'
            },
            {
              tag: '午餐备选 · 排队超 15 分切',
              nameZh: '挟才刀削面（海鲜面/海螺粥）',
              nameKo: '협재칼국수',
              nameEn: 'Hyeopjae Kalguksu',
              addressKo: '제주특별자치도 제주시 한림읍 협재로 3',
              lat: 33.39400,
              lng: 126.23860,
              travelMode: 'walking',
              note: '周六 09:00–20:00（最后点单 19:30）· 热汤面吹完海风很暖身'
            },
            {
              tag: '晴天首选 · 看飞扬岛',
              nameZh: '挟才海水浴场',
              nameKo: '협재해수욕장',
              nameEn: 'Hyeopjae Beach',
              addressKo: '제주특별자치도 제주시 한림읍 협재리 2497-1',
              lat: 33.39423,
              lng: 126.24082,
              travelMode: 'walking',
              note: '14:25–15:20 晴看海：贝壳白沙 + 黑色玄武岩礁石，正对飞扬岛，向金陵方向走几分钟人更少'
            },
            {
              tag: '雨天首选 · 步行 5 分钟',
              nameZh: '翰林公园 / 挟才窟·双龙窟（恒温溶洞）',
              nameKo: '한림공원',
              nameEn: 'Hallim Park (Hyeopjaegul & Ssangyonggul)',
              addressKo: '제주특별자치도 제주시 한림읍 한림로 300',
              lat: 33.38929,
              lng: 126.24029,
              travelMode: 'walking',
              note: '14:25–15:20 雨进恒温溶洞：冬季 09:00–16:30 停票 · 成人 ₩15,000（≈ ¥75）· 洞内恒温避风雨'
            }
          ],
          dining: [
            {
              mealTag: 'D3 午餐 · 海鲜拌饭（13:22–14:25）',
              nameZh: '안녕협재씨 제주점（主打）',
              nameKo: '안녕협재씨 제주점',
              addressKo: '제주시 한림읍 협재1길 30',
              hours: '周六 09:00–16:30（最后点单 15:50）',
              orderKo: '딱새우장비빔밥 하나, 돌문어장비빔밥 하나 주세요.',
              orderZh: '酱腌小虾、章鱼拌饭各一。约 ₩35,000',
              howToEat: '酱已有咸味，先尝再拌。酱虾一般是生腌，肠胃弱就两份都点章鱼。周六若排队超 15 分钟果断换 협재칼국수。'
            },
            {
              mealTag: 'D3 午餐备选（排队超 15 分果断切）',
              nameZh: '협재칼국수 海鲜刀削面',
              nameKo: '협재칼국수',
              addressKo: '제주시 한림읍 협재로 3',
              hours: '周六 09:00–20:00（最后点单 19:30）',
              orderKo: '해물칼국수 하나, 보말죽 하나 주세요.',
              orderZh: '海鲜刀削面、海螺粥各一。约 ₩33,000',
              howToEat: '海螺粥先吃，凉了会变稠。若不吃海鲜则改去 협재온다정（黑猪清汤 ₩11,000，午休 15:00–17:00）。'
            }
          ],
          guide: {
            placeTitle: '挟才海滩与飞扬岛 · 贝壳白沙与 1002 年之谜',
            whatToSee: '白沙是磨碎的贝壳，下面压着黑色玄武岩。浅水透出白底，所以阴天也发绿。若下午下雨，直接进步行 5 分钟外的翰林公园恒温双龙溶洞避雨。',
            howToSee: '站到黑礁石旁，让礁石压住画面下沿，飞扬岛放在正中。再往 금능（金陵）方向走几分钟，人更少。',
            history: '古籍《高丽史》记载 1002 年海中有山喷发，后人认为就是飞扬岛；但岩石氩氩测年约 2.7 万年，学界仍在争论。冬天西北风会把沙吹走，所以沙滩年年不同。'
          },
          notes: '当天午餐吃海鲜拌饭或刀削面，避免与晚上烤黑猪肉撞味；14:25–15:20 按天况二选一（晴看海、雨进恒温溶洞）。',
          routeCoords: [
            [33.44843, 126.30746],
            [33.4320, 126.2800],
            [33.4120, 126.2600],
            [33.39423, 126.24082]
          ]
        },
        {
          id: 'd3-leg5',
          stepNum: 5,
          time: '15:24 – 16:55',
          title: '挟才坐约 15:24 202 路回五日市场（16:29 到）→ 打车回 Hotel Elin 取行李 → 16:55 到 제주 썬호텔[북] 站台（最晚坐约 15:39；打车最晚 16:15 走）',
          mode: 'bus202',
          boarding: {
            zhName: '挟才海水浴场站东侧（협재해수욕장[동] · 往济州市）',
            koName: '협재해수욕장[동]',
            walkHint: '过马路到东侧站台（협재해수욕장[동]）坐约 15:24 的 202 路（最晚 15:39，15:54 来不及），16:29 到 오일시장 后打车回 Hotel Elin 取行李，16:55 到 제주 썬호텔[북] 站台',
            lat: 33.39421,
            lng: 126.24098
          },
          transit: {
            lineBadge: '202 路返程 + 五日市场打车取行李',
            directionKo: '제주시 / 오일시장 방면',
            directionZh: '往济州市方向（切勿坐成去西归浦方向！）',
            interval: '推荐 15:24（余量 32 分）/ 最晚 15:39（余量 17 分）'
          },
          alighting: {
            zhName: 'Hotel Elin 取行李 → 제주 썬호텔[북] 站台',
            koName: '제주 썬호텔[북]',
            duration: '202 路约 65 分钟 + 打车取行李步行到站约 26 分钟',
            fare: '1,150 KRW + 打车 ~6,000 KRW',
            tmoneyHint: '16:29 抵五日市场 → 打车回 Hotel Elin 取行李 → 16:55 抵 제주 썬호텔[북] 站台（余量 32 分钟稳赶 17:27 600 路）'
          },
          taxiPlanB: {
            duration: '直达打车约 35 分钟',
            costKrw: '~30,000 KRW',
            costCny: '≈ ¥150',
            note: '若错过 15:39 或雨势变大，最晚 16:15 从挟才直接打车回 Hotel Elin 取行李'
          },
          taxiCard: {
            destKo: '엘린호텔 (연동)',
            addressKo: '제주특별자치도 제주시 은남1길 4',
            destZh: 'Hotel Elin（取寄存大行李）',
            noteKo: '기사님, 제주시 연동 엘린호텔로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '撤离红线：推荐 15:24 坐 202 路（余量 32 分）；最晚 15:39（余量 17 分，15:54 来不及）；打车回酒店最晚 16:15 走！17:15 前必须推行李站到 제주 썬호텔[북] 站台等 17:27 600 路。'
          },
          notes: '600 路白天 50 分钟一班，16:55 到站后休整上洗手间、留足余量最稳妥。',
          routeCoords: [
            [33.39421, 126.24098],
            [33.4280, 126.2780],
            [33.46264, 126.31269],
            [33.4835, 126.3950],
            [33.49367, 126.47846],
            [33.48932, 126.49544],
            [33.48990, 126.49373]
          ]
        },
        {
          id: 'd3-leg6',
          stepNum: 6,
          time: '17:27 – 19:05',
          title: '17:27 坐 600 路南下 → 18:56 抵 샛기정공원 → 步行 8 分钟 19:05 入住 Hotel Yeon（备选约 18:17 600 路[2024版时刻表以 Naver 实时为准] 或 Kakao T 直达约 ₩42,000–50,000）',
          mode: 'bus600',
          boarding: {
            zhName: '济州太阳酒店站北侧（제주 썬호텔[북]，距 Hotel Elin 约 170m）',
            koName: '제주 썬호텔[북]',
            walkHint: '17:15 前到北侧站台（제주 썬호텔[북] · 往西归浦方向），坐 17:27 600 路（备选约 18:17 600 路[2024版时刻表以 Naver 实时为准]，或 Kakao T 直达约 ₩42,000–50,000）',
            lat: 33.48990,
            lng: 126.49373
          },
          transit: {
            lineBadge: '600 路 机场豪华大巴（白天 50 分一班）',
            directionKo: '서귀포칼호텔 방면',
            directionZh: '往中文 / 西归浦 KAL 酒店方向（大行李放车底行李舱）',
            interval: '约 50 分钟一班（17:27 / 备选约 18:17 以 Naver 实时为准）'
          },
          alighting: {
            zhName: '샛기정공원 站 → 推行李步行 8 分钟入住 Hotel Yeon',
            koName: '샛기정공원',
            duration: '车程约 89 分钟（18:56 抵站）+ 步行 8 分钟（19:05 入住）',
            fare: '4,500–5,500 KRW/人（刷 T-money）',
            tmoneyHint: '上车报站名“샛기정공원”刷卡；下车直线 480m 带行李步行约 8 分钟于 19:05 到 Hotel Yeon 办入住'
          },
          taxiPlanB: {
            duration: '约 55 分钟',
            costKrw: '~42,000–50,000 KRW',
            costCny: '≈ ¥210–250',
            note: '错过 17:27 可查 Naver 约 18:17 班次，或直接 Kakao T 打车直达 Hotel Yeon（前台开到 22:00）'
          },
          taxiCard: {
            destKo: '호텔연 (서귀포)',
            addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
            destZh: 'Hotel Yeon（西归浦大本营）',
            noteKo: '기사님, 서귀포 솔동산로 호텔연으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '注意：Hotel Yeon 前台营业时间为 09:00–22:00；18:56 下 600 路后带行李步行约 8 分钟（备伞），19:05 办入住放下行李再去吃晚餐。'
          },
          notes: '19:05 抵 Hotel Yeon 办完入住放下大件行李，轻装出门吃西归浦烤黑猪肉。',
          routeCoords: [
            [33.48990, 126.49373],
            [33.4550, 126.4450],
            [33.3920, 126.3820],
            [33.3150, 126.3520],
            [33.2520, 126.4120],
            [33.2455, 126.4950],
            [33.24611, 126.55965],
            [33.24394, 126.56212]
          ]
        },
        {
          id: 'd3-leg7',
          stepNum: 7,
          time: '19:20 – 21:00',
          title: '西归浦晚餐 뽈살집 제주본점 黑猪肉烤肉（周六 15:00–24:00）',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Yeon 出发 → 步行约 10 分钟（或起步价打车）',
            koName: '호텔연',
            walkHint: '19:20 从 Hotel Yeon 轻装步行约 10 分钟至 뽈살집 제주본점；若雨大可直接起步价打车 3 分钟',
            lat: 33.24394,
            lng: 126.56212
          },
          transit: {
            lineBadge: '步行 10 分钟 / 雨天起步价打车',
            directionKo: '뽈살집 제주본점 (서귀포시 중정로91번길 41)',
            directionZh: '往偶来市场旁 뽈살집 제주본점 烤黑猪肉',
            interval: '周六 15:00–24:00 营业，不赶时间'
          },
          alighting: {
            zhName: '뽈살집 제주본점（西归浦烤黑猪肉）',
            koName: '뽈살집 제주본점',
            duration: '晚餐约 1.5 小时（19:20–21:00）',
            fare: '步行免费（打车约 4,300 KRW）',
            tmoneyHint: '备选更近的 먹고정（厚切黑猪肉，每天 12:00–24:00）'
          },
          taxiPlanB: {
            duration: '约 3 分钟',
            costKrw: '~4,300 KRW',
            costCny: '≈ ¥22',
            note: '雨大或走累了直接打起步价出租车过去'
          },
          taxiCard: {
            destKo: '뽈살집 제주본점',
            addressKo: '제주특별자치도 서귀포시 중정로91번길 41',
            destZh: '뽈살집 济州总店（西归浦烤黑猪肉）',
            noteKo: '기사님, 서귀포 뽈살집 제주본점으로 가주세요.'
          },
          gateAlert: null,
          waypoints: [
            {
              tag: '晚餐主打 · 烤黑猪肉',
              nameZh: '뽈살집 济州总店（烤黑猪肉）',
              nameKo: '뽈살집 제주본점',
              nameEn: 'Ppolsaljip Jeju Main',
              addressKo: '제주특별자치도 서귀포시 중정로91번길 41',
              lat: 33.24930,
              lng: 126.56460,
              travelMode: 'walking',
              note: '周六 15:00–24:00 · 猪肉拼盘中份 + 鳀鱼酱 + 萝卜叶苹果水冷面'
            },
            {
              tag: '晚餐备选 · 更近',
              nameZh: '먹고정 厚切黑猪肉',
              nameKo: '먹고정',
              nameEn: 'Meokgojeong',
              addressKo: '제주특별자치도 서귀포시 명동로 5-1',
              lat: 33.24760,
              lng: 126.56350,
              travelMode: 'walking',
              note: '每天 12:00–24:00 · 距酒店更近，厚切黑猪肉 500g'
            }
          ],
          dining: [
            {
              mealTag: 'D3 晚餐 · 烤黑猪肉（19:20–21:00）',
              nameZh: '뽈살집 제주본점（主打）',
              nameKo: '뽈살집 제주본점',
              addressKo: '서귀포시 중정로91번길 41',
              hours: '周六 15:00–24:00',
              orderKo: '모듬스페셜 중자 하나 주세요. 멜젓도 주세요.',
              orderZh: '猪肉拼盘中份，加鳀鱼酱。约 ₩49,000',
              howToEat: '第一块只蘸盐，第二块蘸热的 멜젓（鳀鱼酱）。肉吃完再点 열무사과물냉면（萝卜叶苹果水冷面 ₩6,000）。雨大就打车过去。'
            },
            {
              mealTag: 'D3 晚餐备选 · 更近',
              nameZh: '먹고정 厚切黑猪肉',
              nameKo: '먹고정',
              addressKo: '서귀포시 명동로 5-1',
              hours: '每天 12:00–24:00',
              orderKo: '흑돼지근고기 500그램 주세요.',
              orderZh: '厚切黑猪肉 500 克。约 ₩60,000',
              howToEat: '让店员剪肉翻面，别急着自己动。'
            }
          ],
          notes: '周六营业至 24:00，办完入住从容吃烤黑猪肉，完美结束西线转场日。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.24680, 126.56340],
            [33.24930, 126.56460]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 4 · 周日 12/20 · 雨天温泉 + 李仲燮故居/素菴纪念馆/书店 + 偶来市场
       ====================================================================== */
    {
      id: 'day4',
      dayNum: 4,
      date: '2026-12-20',
      weekday: '周日',
      shortDate: '12/20',
      title: '全天雨日：线上免税下单 → 山房山碳酸温泉 → 李仲燮故居 + 偶来市场',
      baseHotelId: 'yeon',
      weather: {
        temp: '10–14°C',
        condition: '全天有雨 · 室内与温泉为主',
        rain: '全天降雨',
        wind: '海边阵风',
        sunset: '17:26',
        level: 'rain'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '周日室内路线已核实：主馆闭馆扩建且 유화당 周日休，已全部切换为周日正常开放的「李仲燮故居 + 素菴纪念馆 / 사이서가 书店咖啡」。'
        },
        {
          level: 'info',
          text: '新罗线上免税店截单（周二 12:00 飞）：首尔店发货为周一 14:30，济州店发货为周一 18:30，建议今早 09:30–10:45 趁下雨一次下完最稳。'
        },
        {
          level: 'info',
          text: '小雨加分备选：山茶花之丘（카멜리아힐）距山房山温泉仅约 15 分钟车程，周日若只是小雨可在泡温泉前顺路插逛 1 小时（详情与一键导航见第 2 段「导航」页签）。'
        }
      ],
      legs: [
        {
          id: 'd4-leg1',
          stepNum: 1,
          time: '09:00 – 10:45',
          title: 'Hotel Yeon 野餐篮早餐 + 线上免税店下单',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Yeon 客房',
            koName: '호텔연',
            walkHint: '09:00 慢享酒店野餐篮早餐 → 09:30–10:45 在手机完成新罗/乐天线上免税店下单',
            lat: 33.24394,
            lng: 126.56212
          },
          transit: {
            lineBadge: '酒店休整 + 免税下单',
            directionKo: '온라인 면세점 주문',
            directionZh: '避开周日早间大雨，整理好泳衣泳帽准备泡温泉',
            interval: '11:00 准时出门打车'
          },
          alighting: {
            zhName: '11:00 Hotel Yeon 门口上出租车',
            koName: '호텔연',
            duration: '约 1 小时 45 分',
            fare: '0 KRW',
            tmoneyHint: '去山房山碳酸温泉若泡露天池，记得带泳衣和泳帽'
          },
          taxiPlanB: {
            duration: '酒店内',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '新罗截单周一 14:30（首尔发）/ 18:30（济州发），今天下单最从容'
          },
          taxiCard: {
            destKo: '호텔연 (서귀포)',
            addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
            destZh: 'Hotel Yeon（西归浦旧城）',
            noteKo: '기사님, 서귀포 솔동산로 호텔연으로 가주세요.'
          },
          gateAlert: null,
          notes: '雨天睡饱吃好再出门，完全不赶路。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.24404, 126.56222]
          ]
        },
        {
          id: 'd4-leg2',
          stepNum: 2,
          time: '11:00 – 15:30',
          title: '打车去山房山 → 온천밥집 清淡午餐 → 山房山碳酸温泉泡汤',
          mode: 'taxi',
          boarding: {
            zhName: 'Hotel Yeon 门口',
            koName: '호텔연',
            walkHint: '11:00–11:40 打车约 27km 直达山房山碳酸温泉，零淋雨',
            lat: 33.24394,
            lng: 126.56212
          },
          transit: {
            lineBadge: '打车直达（约 40 分钟）',
            directionKo: '제주산방산탄산온천 방면',
            directionZh: '往安德面山房山碳酸温泉（每天 06:00–23:00，露天池 10:00–22:00）',
            interval: '随叫随走'
          },
          alighting: {
            zhName: '山房山碳酸温泉 & 온천밥집',
            koName: '제주산방산탄산온천',
            duration: '车程约 40 分钟 · 吃饭泡汤至 15:30',
            fare: '打车约 28,000 KRW（≈ ¥140）',
            tmoneyHint: '11:40–12:25 先在温泉旁 온천밥집 吃七分饱，12:30–15:30 泡碳酸温泉'
          },
          taxiPlanB: {
            duration: '约 40 分钟',
            costKrw: '~28,000 KRW',
            costCny: '≈ ¥140',
            note: '雨天往返打车最舒服；省钱回程可在 탄산온천 站坐 202（仅绕德修班次停，约 40 分一班）'
          },
          taxiCard: {
            destKo: '제주산방산탄산온천',
            addressKo: '제주특별자치도 서귀포시 안덕면 사계북로41번길 192',
            destZh: '济州山房山碳酸温泉',
            noteKo: '기사님, 제주산방산탄산온천으로 가주세요.'
          },
          gateAlert: {
            level: 'info',
            text: '露天池需穿泳衣并戴泳帽；室内裸汤无需泳衣。泡汤前后多喝水。'
          },
          waypoints: [
            {
              tag: '周日小雨顺路 · 车程 15 分',
              nameZh: '山茶花之丘（카멜리아힐）',
              nameKo: '카멜리아힐',
              nameEn: 'Camellia Hill',
              addressKo: '제주특별자치도 서귀포시 안덕면 병악로 166',
              lat: 33.28963,
              lng: 126.36989,
              travelMode: 'driving',
              note: '插入条件：周日若仅小雨，可于山房山温泉前顺路插 15 分钟车程赏冬日山茶花。冬季 08:30–18:00（17:00 停入），成人 ₩12,000（≈ ¥60）。'
            }
          ],
          dining: [
            {
              mealTag: 'D4 午餐 · 清淡热汤（11:40–12:25）',
              nameZh: '제주산방산탄산온천밥집（温泉旁）',
              nameKo: '제주산방산탄산온천밥집',
              addressKo: '서귀포시 안덕면 사계북로41번길 197',
              hours: '周日 10:30–20:00',
              orderKo: '무청시래기국 하나, 뚝배기불고기 하나 주세요.',
              orderZh: '干萝卜叶汤、砂锅牛肉各一。约 ₩24,000（另有黑猪泡菜锅 ₩11,000）',
              howToEat: '前一晚刚吃烤猪肉，这顿清淡些。吃七分饱再泡汤，泡前后多喝水。'
            }
          ],
          notes: '原计划另一家面馆有闭店冲突，已全部替换为温泉旁周日稳定营业的 온천밥집。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.2480, 126.4850],
            [33.2490, 126.3950],
            [33.24891, 126.29874]
          ]
        },
        {
          id: 'd4-leg3',
          stepNum: 3,
          time: '15:45 – 16:30',
          title: '山房山打车回 Hotel Yeon 放泳衣休整',
          mode: 'taxi',
          boarding: {
            zhName: '山房山碳酸温泉门口',
            koName: '제주산방산탄산온천',
            walkHint: '15:45 用 Kakao T 或门口打车回 Hotel Yeon 放湿泳衣',
            lat: 33.24891,
            lng: 126.29874
          },
          transit: {
            lineBadge: '打车回西归浦（约 40 分钟）',
            directionKo: '서귀포 호텔연 방면',
            directionZh: '返回 Hotel Yeon（备选在 탄산온천 站坐约 40 分一班的 202）',
            interval: '随叫随走'
          },
          alighting: {
            zhName: 'Hotel Yeon',
            koName: '호텔연',
            duration: '约 40 分钟（16:30 到店）',
            fare: '约 28,000 KRW（≈ ¥140）',
            tmoneyHint: '放好泳衣后全程步行逛李仲燮街与偶来市场'
          },
          taxiPlanB: {
            duration: '约 40 分钟',
            costKrw: '~28,000 KRW',
            costCny: '≈ ¥140',
            note: '泡完温泉全身暖和，打车回酒店避免吹风着凉'
          },
          taxiCard: {
            destKo: '호텔연 (서귀포)',
            addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
            destZh: 'Hotel Yeon（回酒店放泳衣）',
            noteKo: '기사님, 서귀포 솔동산로 호텔연으로 가주세요.'
          },
          gateAlert: null,
          notes: '若泡完太累想喝甜汤，16:30–17:20 可去 파시랑（태평로 415，周日 11:00–20:00）喝红豆粥 ₩10,000。',
          routeCoords: [
            [33.24891, 126.29874],
            [33.2490, 126.3950],
            [33.2480, 126.4850],
            [33.24394, 126.56212]
          ]
        },
        {
          id: 'd4-leg4',
          stepNum: 4,
          time: '16:35 – 19:30',
          title: '步行逛李仲燮故居 → 素菴纪念馆/사이서가 → 안거리밖거리 晚餐 → 每日偶来市场',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Yeon → 李仲燮故居（이중섭거주지，每天 09:00–18:00）',
            koName: '이중섭거주지',
            walkHint: '16:35–16:50 李仲燮故居（이중섭로 29）→ 16:55–17:25 二选一：素菴纪念馆（소암기념관 09:00–18:00）或 사이서가 书店咖啡（10:00–18:00，댕유지티 ₩6,000）',
            lat: 33.24555,
            lng: 126.56433
          },
          transit: {
            lineBadge: '全程步行闭环（雨天顶棚友好）',
            directionKo: '이중섭거주지 → 안거리밖거리 → 서귀포매일올레시장',
            directionZh: '17:30 吃 안거리밖거리 定食烤方头鱼 → 18:35 逛全顶棚每日偶来市场（冬季至 20:00）',
            interval: '各点之间步行 2–6 分钟'
          },
          alighting: {
            zhName: '西归浦每日偶来市场（서귀포매일올레시장）',
            koName: '서귀포매일올레시장',
            duration: '约 3 小时慢逛 + 晚餐',
            fare: '免费（市场全顶棚不淋雨）',
            tmoneyHint: '顺便买柑橘和明天上午办公的零食，步行 8 分钟回 Hotel Yeon'
          },
          taxiPlanB: {
            duration: '全程步行',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '全部集中在酒店 650m 步行圈内'
          },
          taxiCard: {
            destKo: '서귀포매일올레시장',
            addressKo: '제주특별자치도 서귀포시 중앙로62번길 18',
            destZh: '西归浦每日偶来市场',
            noteKo: '기사님, 서귀포매일올레시장 입구로 가주세요.'
          },
          gateAlert: {
            level: 'info',
            text: '加分项：이중섭로 33 的创作工作室有李仲燮文献展（至 2027-01-31），周日是否开放请先打 064-760-3573 确认。'
          },
          dining: [
            {
              mealTag: 'D4 晚餐 · 济州定食+烤方头鱼（17:30–18:30）',
              nameZh: '안거리밖거리（酒店旁）',
              nameKo: '안거리밖거리',
              addressKo: '서귀포시 솔동산로 6-1',
              hours: '周日营业（午休 15:30–17:00，晚市 17:00 起，最后点单 20:00）',
              orderKo: '정식 2인분하고 왕옥돔구이 하나 주세요.',
              orderZh: '定食两份，加烤方头鱼一条。约 ₩42,000（定食 ₩12,000/份 + 烤方头鱼 ₩18,000）',
              howToEat: '方头鱼是济州办祭祀常用的鱼，从背部顺着刺拆。续免费小菜用英文说：“More side dishes, please.”（或指给店员看：반찬 조금 더 주세요）。'
            }
          ],
          guide: {
            placeTitle: '李仲燮街与每日偶来市场 · 1.4 坪里的团圆记忆',
            whatToSee: '故居里那间房只有 1.4 坪，约 4.6 平方米。画家一家四口在这里避难。',
            howToSee: '先站在房门口，用身体量一量大小，再沿坡往上走，回头找海和 섶섬（森岛）。晚饭后逛市场，先走完一圈，再决定买什么。',
            history: '1951 年战争中，他们常去海边抓螃蟹充饥。后来妻儿去了日本，他反复画孩子和螃蟹。那段苦日子，是他记忆里难得的团圆。'
          },
          notes: '市场冬季营业至 20:00，晚饭后 18:35 进场时间充裕。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.24555, 126.56433],
            [33.24423, 126.56410],
            [33.25015, 126.56323]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 5 · 周一 12/21 · 上午办公 · 下午看雪（+ 封路备选正房瀑布/独立岩）
       ====================================================================== */
    {
      id: 'day5',
      dayNum: 5,
      date: '2026-12-21',
      weekday: '周一',
      shortDate: '12/21',
      title: '上午办公 → 14:05 打车上 1100 高地看雪 → 末班 240 转 202 下山',
      baseHotelId: 'yeon',
      weather: {
        temp: '山下 6–10°C / 高地 -2 到 -4°C',
        condition: '上午有雨 · 下午转晴（高地有雪）',
        rain: '上午小雨 · 午后转晴',
        wind: '山顶微寒',
        sunset: '17:27',
        level: 'good'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '13:00 必查济州警察厅路况与 CCTV！1100 路若封路或要求装雪链，立刻切下方「封路备选：正房瀑布 + 独立岩」。注意：雪花巴士 1100/1100-1 本周仅周六日开，周一无车；全公交上山赶不上 14:15 240 路，必须打车上山！'
        },
        {
          level: 'warn',
          text: '22:00 前必做：Hotel Yeon 前台 09:00–22:00 有人，明早 07:05 出门无人值守！今晚 22:00 前结清账、确认次日早餐篮与还钥匙方式。'
        }
      ],
      legs: [
        {
          id: 'd5-leg1',
          stepNum: 1,
          time: '08:30 – 13:30',
          title: 'Hotel Yeon 早餐 + 高效远程办公（13:00 查 1100 路况与 CCTV）',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Yeon 客房书桌',
            koName: '호텔연',
            walkHint: '08:30 吃野餐篮早餐 → 09:00–13:30 房内远程办公 → 13:00 查济州警察厅路况和 CCTV 确认 1100 路未封路',
            lat: 33.24394,
            lng: 126.56212
          },
          transit: {
            lineBadge: '酒店内办公 + 13:00 路况闸门',
            directionKo: '1100도로 CCTV / 통제 확인',
            directionZh: '若封路或限雪链，14:05 直接转去正房瀑布 + 独立岩',
            interval: '13:30 结束办公出门吃饭'
          },
          alighting: {
            zhName: '13:35 步行去 솔동산고기국수 吃午餐',
            koName: '솔동산고기국수',
            duration: '办公至 13:30',
            fare: '0 KRW',
            tmoneyHint: '出门穿羽绒服、手套，务必带冰爪（高地约 -2 到 -4°C）'
          },
          taxiPlanB: {
            duration: '酒店内',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '14:15 还没坐上车，或预计 15:20 后才到高地，就果断放弃上山'
          },
          taxiCard: {
            destKo: '솔동산고기국수',
            addressKo: '제주특별자치도 서귀포시 부두로 23',
            destZh: '松东山猪肉汤面（13:35 午餐）',
            noteKo: '기사님, 부두로 솔동산고기국수로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '时间闸门：솔동산고기국수 17:00 关门不能当晚餐，改在 13:35 快速吃午饭，14:05 准时上山！'
          },
          dining: [
            {
              mealTag: 'D5 午餐 · 快速热面（13:35–14:00）',
              nameZh: '솔동산고기국수（猪肉汤面）',
              nameKo: '솔동산고기국수',
              addressKo: '서귀포시 부두로 23',
              hours: '周一 09:00–17:00（不可当晚餐！）',
              orderKo: '고기국수 하나, 반반국수 하나 주세요.',
              orderZh: '猪肉汤面、双拼面各一。约 ₩22,000',
              howToEat: '汤面先吃，面久放会坨。赶着 14:05 上山，坐下就点！'
            }
          ],
          notes: '吃完直接门口叫车上山。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.24294, 126.56522]
          ]
        },
        {
          id: 'd5-leg2',
          stepNum: 2,
          time: '14:05 – 15:55',
          title: '14:05 打车上山 → 汉拿山 1100 高地湿地木栈道（全程穿冰爪）',
          mode: 'taxi',
          boarding: {
            zhName: '솔동산고기국수 / Hotel Yeon 门口',
            koName: '솔동산고기국수',
            walkHint: '14:05 上车前务必先问司机能不能走 1100 路！约 26km，雪天留足 45 分钟，14:50 抵达',
            lat: 33.24294,
            lng: 126.56522
          },
          transit: {
            lineBadge: '打车直达（约 45 分钟）',
            directionKo: '1100도로 → 1100고지 휴게소',
            directionZh: '沿 1100 公路直达高地湿地木栈道（14:50–15:55 游览）',
            interval: '14:15 为最晚上车闸门'
          },
          alighting: {
            zhName: '1100 高地休息站 & 高山湿地木栈道',
            koName: '1100고지휴게소',
            duration: '车程约 45 分钟 · 游览约 65 分钟',
            fare: '约 28,000–32,000 KRW（≈ ¥145–165）',
            tmoneyHint: '全公交上山赶不上 14:15 的 240 路，打车上山是唯一可行方案'
          },
          taxiPlanB: {
            duration: '约 45 分钟',
            costKrw: '28,000–32,000 KRW',
            costCny: '≈ ¥145–165',
            note: '14:15 还没坐上车或预计 15:20 后才到高地，直接转封路备选'
          },
          taxiCard: {
            destKo: '1100고지 휴게소',
            addressKo: '제주특별자치도 서귀포시 1100로 1555',
            destZh: '汉拿山 1100 高地休息站（高山湿地）',
            noteKo: '기사님, 1100도로 통행 가능하면 1100고지 휴게소로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '15:55 必须收尾离开木栈道！16:00 站到 1100고지휴게소 南行站台，绝不能错过当天最后一班南行 240 路！'
          },
          guide: {
            placeTitle: '汉拿山 1100 高地湿地 · 拉姆萨尔高山湿地',
            whatToSee: '火山坡上的一片浅湿地。冬天看枯草、薄冰和挂霜的树枝，不是看大雪山。',
            howToSee: '先走完木栈道一圈，约 20 分钟，再回到喜欢的位置等云散。低头看冰面倒影。全程穿冰爪，15:55 收尾去等车。',
            history: '山坡的水流到平缓处停下，就成了高山湿地。2009 年列入拉姆萨尔湿地名录，养着 자주땅귀개 等濒危物种，所以千万别踏出木栈道。'
          },
          notes: '高地气温约 -2 到 -4°C，手机低温掉电快，备好充电宝。',
          routeCoords: [
            [33.24294, 126.56522],
            [33.2550, 126.4900],
            [33.2850, 126.4580],
            [33.3220, 126.4560],
            [33.3575, 126.4628]
          ]
        },
        {
          id: 'd5-leg3',
          stepNum: 3,
          time: '16:00 – 16:45',
          title: '16:00 站南行站台 → 坐 16:08–16:11 当天末班南行 240 路下山到中文',
          mode: 'bus240',
          boarding: {
            zhName: '1100 高地休息站（南行站台 · 往中文方向）',
            koName: '1100고지휴게소',
            walkHint: '16:01 是 어리목 发车时间，到 1100 高地约 16:08–16:11！务必 16:00 站好，别等到 16:30（已无车）',
            lat: 33.3575,
            lng: 126.4628
          },
          transit: {
            lineBadge: '240 路（当天最后一班南行！）',
            directionKo: '중문 / 1100도로입구 방면',
            directionZh: '往中文方向（约 16:41 到中文，首选在 1100도로입구 下车，距中文邮局换乘站更近约 720m）',
            interval: '仅此一班（错过只能坐 17:35 北行末班去济州市换 801）'
          },
          alighting: {
            zhName: '1100 道路入口站（1100도로입구 · 首选下车站）',
            koName: '1100도로입구',
            duration: '约 30 分钟（约 16:41 抵达中文）',
            fare: '1,150 KRW（刷 T-money）',
            tmoneyHint: '切勿去 ICC 换 600 路（只有 2 分钟换乘极易漏车）！下车步行约 720m 至中文邮局站换 17:09 的 202 路'
          },
          taxiPlanB: {
            duration: '错过南行 240 兜底',
            costKrw: '北行 240 + 801 或叫车',
            costCny: '≈ ¥150',
            note: '万一错过南行末班：坐约 17:35 北行末班到济州市，在 신제주로터리 换 801（18:34 / 19:39）回西归浦'
          },
          taxiCard: {
            destKo: '호텔연 (서귀포)',
            addressKo: '제주특별자치도 서귀포시 솔동산로22번길 17-2',
            destZh: 'Hotel Yeon（西归浦旧城）',
            noteKo: '기사님, 서귀포 솔동산로 호텔연으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '死命令：16:00 前站在南行站台等 16:08–16:11 唯一一班南行末班 240 路！'
          },
          notes: '下车刷 T-money，接下来步行去中文邮局换乘站坐 202 路回西归浦。',
          routeCoords: [
            [33.3575, 126.4628],
            [33.3200, 126.4550],
            [33.2780, 126.4410],
            [33.25164, 126.43152]
          ]
        },
        {
          id: 'd5-leg4',
          stepNum: 4,
          time: '16:50 – 20:00',
          title: '中文换 202 回西归浦 → 18:00 송정식당 炖带鱼 → 22:00 前找前台结账',
          mode: 'bus202',
          boarding: {
            zhName: '中文换乘站（中文邮局 · 중문환승정류장(중문우체국)）',
            koName: '중문환승정류장(중문우체국)',
            walkHint: '从 1100도로입구 步行约 720m 至中文邮局站，主赶 17:09 的 202 路（备选 17:32；16:52 班次较紧）',
            lat: 33.2522,
            lng: 126.4235
          },
          transit: {
            lineBadge: '202 路（主赶 17:09 / 备选 17:32）',
            directionKo: '서귀포등기소 방면',
            directionZh: '往西归浦旧城方向（17:09 班次 17:36 到 서귀포등기소）',
            interval: '约 17–23 分钟一班'
          },
          alighting: {
            zhName: '西归浦登记所站（서귀포등기소）→ 18:00 晚餐 송정식당',
            koName: '서귀포등기소',
            duration: '约 27 分钟（17:36 抵达）',
            fare: '刷 T-money（享换乘优惠）',
            tmoneyHint: '22:00 前务必找 Hotel Yeon 前台结账、确认明早早餐篮与还钥匙方式！'
          },
          taxiPlanB: {
            duration: '中文打车回西归浦约 20 分钟',
            costKrw: '~16,000 KRW',
            costCny: '≈ ¥80',
            note: '202 路班次密且直达，下车顺路吃炖带鱼'
          },
          taxiCard: {
            destKo: '송정식당 (서귀포)',
            addressKo: '제주특별자치도 서귀포시 동문동로 32',
            destZh: '松亭食堂（炖带鱼晚餐）',
            noteKo: '기사님, 동문동로 송정식당으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '睡前必做：22:00 前找 Hotel Yeon 前台结清账，问好明早 06:35 早餐篮与 07:05 无人退房还钥匙方式！行李今晚收好。'
          },
          dining: [
            {
              mealTag: 'D5 晚餐 · 炖带鱼（18:00）',
              nameZh: '송정식당（主打）',
              nameKo: '송정식당',
              addressKo: '서귀포시 동문동로 32',
              hours: '周一 08:00–20:00',
              orderKo: '갈치조림 소자 하나, 공깃밥 두 개 주세요. 덜 맵게 해 주세요.',
              orderZh: '炖带鱼小份、两碗米饭，少辣。₩35,000 起',
              howToEat: '先吃汤汁泡透的萝卜，再拆鱼；带鱼两侧有排刺先去掉。备选：먹고정（12:00–24:00）。'
            }
          ],
          notes: '早点休息，明早 06:15 起床赶 07:25 的 600 路机场大巴！',
          routeCoords: [
            [33.2522, 126.4235],
            [33.2495, 126.4950],
            [33.25313, 126.55979],
            [33.25116, 126.56515]
          ]
        },
        {
          id: 'd5-backup',
          stepNum: 5,
          isBackup: true,
          time: '14:05 – 16:35（封路备选）',
          title: '封路备选：正房瀑布 → 独立岩 + 偶来 7 号线精华段',
          mode: 'taxi',
          optionTag: '1100 路封路时启用',
          boarding: {
            zhName: 'Hotel Yeon / 솔동산고기국수 → 正房瀑布（14:05 打车）',
            koName: '정방폭포',
            walkHint: '若 13:00 查到 1100 路封路或要求装雪链：14:05 打车去正房瀑布（14:15–14:55，冬季约 17:10 停入）→ 15:00 打车去独立岩（用英文说 “Oedolgae Rock parking lot, please”，或亮给司机看：외돌개 주차장）',
            lat: 33.2449,
            lng: 126.5718
          },
          transit: {
            lineBadge: '短途打车 + 偶来 7 号线原路返回',
            directionKo: '정방폭포 → 외돌개 (올레 7코스)',
            directionZh: '15:15–16:30 独立岩 + 偶来 7 号线一小段，16:35 打车回酒店，18:00 照常去 송정식당',
            interval: '车程仅 4–8 分钟'
          },
          alighting: {
            zhName: '独立岩（외돌개 · 偶来 7 号线）',
            koName: '외돌개',
            duration: '约 2.5 小时轻松海岸游',
            fare: '起步价打车各 ~4,800 KRW',
            tmoneyHint: '风浪大时，两处都不要下到礁石上！'
          },
          taxiPlanB: {
            duration: '约 5 分钟',
            costKrw: '~4,800 KRW',
            costCny: '≈ ¥24',
            note: '周一上午山上仍有降雪可能，封路风险不低，此备选同样高质且离酒店极近'
          },
          taxiCard: {
            destKo: '정방폭포',
            addressKo: '제주특별자치도 서귀포시 칠십리로214번길 37',
            destZh: '正房瀑布（封路备选第一站）',
            noteKo: '기사님, 정방폭포 입구로 가주세요.'
          },
          gateAlert: {
            level: 'warn',
            text: '安全提醒：风浪大时，正房瀑布与独立岩两处均严禁下到湿滑礁石上。若下午放晴且偏爱赏花，也可直接打车去山茶花之丘（카멜리아힐）替代上山！'
          },
          waypoints: [
            {
              tag: '封路备选第 1 站',
              nameZh: '正房瀑布',
              nameKo: '정방폭포',
              nameEn: 'Jeongbang Waterfall',
              addressKo: '제주특별자치도 서귀포시 칠십리로214번길 37',
              lat: 33.24490,
              lng: 126.57180,
              travelMode: 'driving',
              note: '韩国唯一直接入海瀑布，冬季约 17:10 停入，离 Hotel Yeon 打车 5 分钟'
            },
            {
              tag: '封路备选第 2 站',
              nameZh: '独立岩（偶来 7 号线）',
              nameKo: '외돌개',
              nameEn: 'Oedolgae Rock',
              addressKo: '제주특별자치도 서귀포시 서홍동 791',
              lat: 33.23903,
              lng: 126.54486,
              travelMode: 'driving',
              note: '崖顶步道看海柱与海岸，从正房瀑布打车约 8 分钟'
            },
            {
              tag: '周一封路+放晴替代',
              nameZh: '山茶花之丘（카멜리아힐）',
              nameKo: '카멜리아힐',
              nameEn: 'Camellia Hill',
              addressKo: '제주특별자치도 서귀포시 안덕면 병악로 166',
              lat: 33.28963,
              lng: 126.36989,
              travelMode: 'driving',
              note: '替代条件：周一若 1100 路封路且下午放晴，可直接打车（约 30 分钟）替代上山赏冬日山茶花。冬季 08:30–18:00（17:00 停入），成人 ₩12,000（≈ ¥60）。'
            }
          ],
          guide: {
            placeTitle: '正房瀑布、独立岩与偶来 7 号线 · 韩国唯一入海瀑布与 4·3 记忆',
            whatToSee: '正房瀑布高 23 米，直接落进海里，韩国仅此一处。独立岩高约 20 米，是海浪削剩的石柱。',
            howToSee: '瀑布先在台阶上看全景，再到下面听水声。独立岩从崖顶步道看，让它单独立在海面上，别靠近崖边。',
            history: '传说徐福曾到正房寻仙药。这里也是 4·3 事件的屠杀地，确认遇难者 255 人，入口旁有 2023 年建的纪念空间。'
          },
          notes: '16:35 打车回酒店休整，18:00 照常去 송정식당 吃炖带鱼。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.2449, 126.5718],
            [33.2425, 126.5580],
            [33.23903, 126.54486]
          ]
        }
      ]
    },

    /* ======================================================================
       DAY 6 · 周二 12/22 · 07:25 坐 600 路直达机场 → 12:00 飞广州
       ====================================================================== */
    {
      id: 'day6',
      dayNum: 6,
      date: '2026-12-22',
      weekday: '周二',
      shortDate: '12/22',
      title: '返程日：07:05 出门 → 07:25 坐 600 路 → 09:07 抵机场',
      baseHotelId: 'yeon',
      weather: {
        temp: '5–11°C',
        condition: '多云转晴 · 零降雨',
        rain: '0mm',
        wind: '微风',
        sunset: '17:27',
        level: 'best'
      },
      dayAlerts: [
        {
          level: 'critical',
          text: '核心更正：샛기정공원 600 路发车时间为 06:10、06:35、07:25、08:15！必须 07:05 出门赶 07:25 班次（09:07 到机场）；08:15 那班 09:57 才到，只作最后手段！'
        }
      ],
      legs: [
        {
          id: 'd6-leg1',
          stepNum: 1,
          time: '06:15 – 07:15',
          title: '06:15 起床吃早餐篮 → 07:05 离开 Hotel Yeon → 步行 8–10 分到 샛기정공원 北侧',
          mode: 'walk',
          boarding: {
            zhName: 'Hotel Yeon（按昨晚约定自助还钥匙）',
            koName: '호텔연',
            walkHint: '06:35–06:55 吃早餐篮 → 07:05 准时推行李出门（直线 480m 带行李步行需 8–10 分钟）→ 07:15 到 샛기정공원 北侧站台',
            lat: 33.24394,
            lng: 126.56212
          },
          transit: {
            lineBadge: '步行 8–10 分钟（带行李）',
            directionKo: '샛기정공원 북측 정류장 (공항 방면)',
            directionZh: '务必站到北侧（往济州机场方向）站台！',
            interval: '07:15 前务必到站'
          },
          alighting: {
            zhName: '샛기정공원 北侧站台（600 路往机场）',
            koName: '샛기정공원',
            duration: '步行约 8–10 分钟',
            fare: '免费',
            tmoneyHint: '确认护照、电子机票、T-money 卡（每人余额 ≥ 5,500 KRW）全部随身'
          },
          taxiPlanB: {
            duration: '步行 8–10 分钟',
            costKrw: '0 KRW',
            costCny: '¥0',
            note: '早起预留 10 分钟慢慢推行李，不急不躁'
          },
          taxiCard: {
            destKo: '샛기정공원 버스정류장 (600번 공항방면)',
            addressKo: '제주특별자치도 서귀포시 동홍동 샛기정공원',
            destZh: '600 路 샛기정공원 往机场站台',
            noteKo: '기사님, 600번 공항 가는 샛기정공원 정류장으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: 'Hotel Yeon 前台 09:00 才上班，今早无人值守，按昨晚确认的方式放好钥匙即可离开。'
          },
          notes: '07:15 站定北侧站台，留足 10 分钟余量等 07:25 发车。',
          routeCoords: [
            [33.24394, 126.56212],
            [33.2453, 126.5601],
            [33.24669, 126.55814]
          ]
        },
        {
          id: 'd6-leg2',
          stepNum: 2,
          time: '07:25 – 09:07',
          title: '07:25 坐 600 路 → 09:07 抵济州机场 → 安检后直奔 인도장 免税提货取号',
          mode: 'bus600',
          boarding: {
            zhName: '샛기정공원 北侧站台（샛기정공원[북] · 往机场）',
            koName: '샛기정공원[북]',
            walkHint: '07:25 准时上 600 路，大行李放车底行李舱',
            lat: 33.24669,
            lng: 126.55814
          },
          transit: {
            lineBadge: '600 路 机场豪华大巴（07:25 班次）',
            directionKo: '제주국제공항 방면',
            directionZh: '往济州国际机场终点站（预计 09:07 抵达，堵车也在 09:30 前后）',
            interval: '下一班 08:15（09:57 才到，尽量别等）'
          },
          alighting: {
            zhName: '济州国际机场（3F 国际出发 → 安检后 직행 인도장 取号）',
            koName: '제주국제공항',
            duration: '约 102 分钟（09:07 抵达）',
            fare: '5,500 KRW/人（刷 T-money）',
            tmoneyHint: '安检出境后，先直奔免税品提货处 인도장 取号排队，再找登机口休息！备好护照与电子机票'
          },
          taxiPlanB: {
            duration: '兜底打车约 70 分钟（47km）',
            costKrw: '~45,000 KRW',
            costCny: '≈ ¥230',
            note: '若 07:38 仍未见 600 路来车，立即叫出租车直奔机场！'
          },
          taxiCard: {
            destKo: '제주국제공항 (국제선 출발)',
            addressKo: '제주특별자치도 제주시 공항로 2',
            destZh: '济州国际机场（国际出发厅）',
            noteKo: '기사님, 제주국제공항 국제선 출발층으로 가주세요.'
          },
          gateAlert: {
            level: 'critical',
            text: '落地流程：值机托运 → 出境安检 → 第一时间冲向免税品提货处「인도장」取号 → 12:00 飞广州（具体柜台时间以机票为准）！'
          },
          notes: '祝旅途平安顺遂！',
          routeCoords: [
            [33.24669, 126.55814],
            [33.2455, 126.4950],
            [33.2520, 126.4120],
            [33.3150, 126.3520],
            [33.3920, 126.3820],
            [33.4550, 126.4450],
            [33.48990, 126.49373],
            [33.5066, 126.4929]
          ]
        }
      ]
    }
  ]
};
